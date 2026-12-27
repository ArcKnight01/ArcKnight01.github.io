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
  includes(match, 'C++', 'C#', 'JavaScript', 'SFML', 'Objective-C', 'CUDA', 'A*');
  excludes(match, 'C', 'Java');
  assert.deepEqual(detect('C / Java'), ['C', 'Java']);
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
  const sample = 'Develop dynamic simulations in C++ or Python. Familiarity with object oriented software development. Strong computer skills including MS Word, PowerPoint and Excel. Basic knowledge of dynamics and linear algebra a plus.';
  const match = detect(sample);
  includes(match, 'C++', 'Microsoft Excel', 'Object-oriented programming', 'Python', 'Simulation', 'Software development');
  excludes(match, 'C', 'Java', 'JavaScript');
  if (vocabulary.includes('Dynamic simulation')) includes(match, 'Dynamic simulation');
  if (vocabulary.includes('Linear algebra')) includes(match, 'Linear algebra');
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
