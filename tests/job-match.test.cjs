const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {runInNewContext} = require('node:vm');
const {detectSkills, rankEntries} = require('../job-match.js');
const {vocabulary, aliases} = runInNewContext(
  readFileSync(require.resolve('../skills.js'), 'utf8') +
    '\n({vocabulary: portfolioSkillVocabulary, aliases: portfolioSkillAliases})'
);
const detect = text => detectSkills(text, vocabulary, aliases);
const includes = (haystack, ...expected) => expected.forEach(skill => assert.ok(haystack.includes(skill), skill));
const excludes = (haystack, ...unexpected) => unexpected.forEach(skill => assert.ok(!haystack.includes(skill), skill));

test('language names and symbolic boundaries are exact', () => {
  const match = detect('C++17, C#, JavaScript, SFML; Objective-C. C++/CUDA. A*');
  includes(match, 'C++', 'C++17', 'C#', 'JavaScript', 'SFML', 'Objective-C', 'CUDA', 'A*');
  excludes(match, 'C', 'Java');
  assert.deepEqual(detect('C / Java'), ['C', 'Java']);
  assert.deepEqual(detectSkills('C++17', ['C', 'C++']), ['C++']);
  assert.deepEqual(detect('C++17'), ['C++17']);
  assert.deepEqual(detect('javascriptish, sfmlx, cadillac, pythonic, c++foo'), []);
});
test('case, punctuation, phrases, aliases, and canonical deduplication', () => {
  const match = detect('OOP, OBJECT–ORIENTED PROGRAMMING; object oriented software development. ROS2 Jazzy; ROS 2; MPC and Model predictive control; FAST–LIO, FEA, 3D-printing, Microsoft Excel');
  includes(match, 'Object-oriented programming', 'Software development', 'ROS 2 Jazzy', 'ROS 2', 'Model predictive control', 'FAST-LIO', 'Finite-element analysis', '3D printing', 'Microsoft Excel');
  excludes(match, 'C', 'ROS');
  assert.equal(match.filter(x => x === 'Object-oriented programming').length, 1);
  assert.deepEqual(detectSkills('fake alias', vocabulary, {'fake alias':'Nonexistent'}), []);
  assert.deepEqual(detectSkills('dynamic simulations; linear algebra',['Dynamic simulation','Linear algebra']), ['Dynamic simulation','Linear algebra']);
});
test('simulation-role fixture uses explicit skill mentions only', () => {
  const sample = 'Simulation engineering: develop dynamic simulations in C++17 or Python. Familiarity with object oriented software development. Strong computer skills including MS Word, PowerPoint and Excel. Basic knowledge of dynamics and linear algebra a plus.';
  const match = detect(sample);
  includes(match, 'C++17', 'Microsoft Excel', 'Object-oriented programming', 'Python', 'Simulation', 'Software development');
  excludes(match, 'C', 'C++', 'Java', 'JavaScript');
  includes(match, 'Dynamic simulation', 'Linear algebra', 'Microsoft Word', 'Microsoft PowerPoint');
});
test('Microsoft application lists require product context and deduplicate aliases', () => {
  const expected = ['Microsoft Excel', 'Microsoft PowerPoint', 'Microsoft Word'];
  assert.deepEqual(detect('MS Word, PowerPoint and Excel.'), expected);
  assert.deepEqual(detect('Microsoft Office: Word / PowerPoint / Excel'), expected);
  assert.deepEqual(detect('MS Excel and MS Word; Microsoft PowerPoint, MS Excel'), expected);
  assert.deepEqual(detect('excel in your role; use the word carefully'), []);
  assert.deepEqual(detect('Microsoft Office'), []);
  assert.deepEqual(detect('MS WordPress; Excelled; PowerPointish'), []);
  assert.deepEqual(detectSkills('MS Word, PowerPoint and Excel', ['Microsoft Excel']), ['Microsoft Excel']);
});
test('empty and no match, no duplicates, stable ties', () => {
  assert.deepEqual(detect(''), []);
  assert.deepEqual(detect('Experience doing whimsical underwater basket-weaving'), []);
  const entries = [
    {title:'Project A', skills:['Python','Python','C++']},
    {title:'Project B', skills:['Python']},
    {title:'Experience A', skills:['Python','C++']},
    {title:'Experience B', skills:['CAD']},
  ];
  assert.deepEqual(rankEntries(entries,['Python','Python','C++']).map(x => [x.title,x.matched.length]), [['Project A',2],['Experience A',2],['Project B',1]]);
  assert.deepEqual(rankEntries(entries,[]), []);
});
