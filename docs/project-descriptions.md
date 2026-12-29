# Longer project descriptions: record and integration plan

Recorded 27 December 2026 from the published pages. Consolidated 29 December 2026: the longer descriptions are integrated into the detail pages, and the former listing disclosures are archived here verbatim. The short card descriptions and links remain unchanged.

Owner confirmations on 29 December: the CubeSat course had 24 students; RoboSail had both wind-speed and wind-direction sensors installed. The CubeSat page now incorporates the expanded teaching description and the RoboSail page incorporates the favorite-project, model-airplane controller and remote sail-adjustment wording. DriverJolt retains the original gentle-alert detail. The other longer descriptions were already represented in the respective pages. The review below is the historical pre-consolidation record, including the original wording and discrepancies.

## Result

Almost everything in the boxes is already on the project pages.

| Status | Projects | Meaning |
| --- | --- | --- |
| Already on the page | 15 | Every paragraph is on the project page word for word. |
| Covered | 9 | The page gives the same facts in slightly different words. |
| Decision needed | 2 | The box has a detail that the page lacks, or the two disagree. |

Two projects need your answer before their boxes could go:

1. **CubeSat:** did the course have around twenty students, or 24?
2. **RoboSail:** was the wind speed sensor fitted to the boat, or only considered?

One related point on UniBots: the text calls you "founder and President", while the thanks paragraph on the page names "my Co-President Mark Yang". Both can be true. Check that it reads the way you want.

## Where the text is stored

| Text | Stored in |
| --- | --- |
| Longer description, Projects cards | `projects/index.html`, and `preview_description` in `projects.json` (all 26 agree) |
| Longer description, About highlights | `about/index.html` |
| Short card text | `projects/index.html` and `about/index.html` only; `projects.json` has a different `summary` |

## How to remove the boxes later

1. Answer the two questions above, then add the approved sentences to the CubeSat and RoboSail pages.
2. Try it on one card first, and check the card height and spacing on a phone and a desktop.
3. Remove each `<details class="project-description">` block from `projects/index.html` (26) and `about/index.html` (4). Keep the short text, the skill tags and "View Project".
4. Keep `preview_description` in `projects.json` as the archive. If you use the modular structure, rename it to `archived_description`, which is never shown.
5. Remove the `.project-description` rules from `site.css`, and update the README paragraph that says every card has a box.
6. Check the skill filter, the job matcher and every card link. Neither tool reads the description text, only the skill tags, so results should not change.

What visitors lose is the ability to read a longer summary without leaving the list. If you want to keep that, keep the boxes and have the site builder fill them from the project page, so the text is written once. The [modular structure plan](modular-structure-plan.md) supports either choice.

## All projects

| Project | Words | Status |
| --- | --- | --- |
| Go2 Terrain-Aware Navigation | 223 | Already on the page |
| NMPC-WBC Legged Controller | 194 | Already on the page |
| Mass-Adjustable RC Race Car | 184 | Already on the page |
| Robotics Mechanics & Control | 153 | Already on the page |
| Husky Carbon — Multimodal Locomotion and Navigation | 225 | Already on the page |
| Unitree G1 — Motion Retargeting and Behavior Cloning | 188 | Already on the page |
| NU-Tron · NULondon Robotics Club — UniBots UK 2023 | 72 | Already on the page |
| Sinkers · MIT BWSI AUV Challenge | 46 | Covered |
| NEST | 70 | Covered |
| MIT BWSI Build-A-CubeSat | 61 | Decision needed |
| VEX Robotics | 34 | Covered |
| RoboSail | 143 | Decision needed |
| Project Arcturus | 40 | Covered |
| Cornerstone Surveillance Robot | 117 | Already on the page |
| NUWave | 119 | Already on the page |
| ARM-adillo | 32 | Covered |
| TileMap | 90 | Already on the page |
| Compressing Garbage Can | 143 | Already on the page |
| Quadruped Leg Structural Analysis & Design Optimization | 145 | Already on the page |
| GraphSimulator | 149 | Already on the page |
| Calculus III Graph Project | 53 | Already on the page |
| Cabinator | 62 | Already on the page |
| EZ-Shop | 117 | Covered |
| DriverJolt | 132 | Covered |
| NURobotics Robot Dog | 39 | Covered |
| URSULA | 44 | Covered |

## About highlights

- **NULondon Robotics Club — UniBots UK 2023**: identical to the Projects card.
- **MIT BWSI AUV Challenge**: identical to the Projects card.
- **VEX Robotics**: a different, longer text, stored only in `about/index.html`. The first paragraph of the VEX page has the same facts in nearly the same words. Exact text:

  > In all four years of high school, I was a member and eventually the captain of our VEX Robotics team, Bucs Robotics 2621A! In senior year, this team consisted of over 40 members, all working on making our VEX Tipping Point robot, Phoebe, the best it could be. In my freshman year, our VEX Turning Point robot, known simply as the "Bucs Robot," won the Judges Award for our superb design and engineering logbook!
- **NMPC-WBC Legged Controller**: identical to the Projects card.

## Exact text by project

### Go2 Terrain-Aware Navigation

Page: [`/go2-terrain-navigation/`](https://www.aidanrc.com/go2-terrain-navigation/) · Status: **Already on the page** · Source note in `projects.json`: current detailed project description (new project)

**Short card text**

> Terrain-aware navigation for the Unitree Go2 in ROS 2 Jazzy and Gazebo, integrating probabilistic elevation mapping, traversability estimation, A* path planning and trajectory tracking.

**Longer description, exact text**

> For EECE 5554 Robot Sensing and Navigation, we developed a terrain-aware navigation stack for the Unitree Go2 in ROS 2 Jazzy and Gazebo, integrating probabilistic elevation mapping, traversability estimation, A* path planning and trajectory tracking. We evaluated a custom C++/CUDA elevation mapper against the elevation_mapping_cupy baseline on a six-goal rough-terrain course, and investigated the effect of traversability weights on route selection in an eleven-goal maze.
>
> Corinne Belanger, William Chu, Jacob Sullivan and I developed the navigation stack in ROS 2 Jazzy at Northeastern. My work encompassed software architecture, mathematical formulation, development and integration of the elevation mapper, traversability costmap, A* path planner and trajectory follower, alongside the companion locomotion controller.
>
> Using the estimated robot pose and point clouds from the simulated Intel RealSense D435 and Unitree L1 LiDAR, our custom mapper transformed observations into a gravity-aligned rolling elevation grid. A per-cell Kalman filtering approach fused height measurements and their uncertainties, while derived terrain geometry and traversability layers informed navigation. FAST-LIO provided LiDAR-inertial odometry to support state estimation and mapping.
>
> The traversability costmap evaluated terrain geometry and the Go2's four-foot footprint at different headings, rejecting candidate configurations that would place a foot on unsafe terrain. Our traversability-aware A* planner balanced geometric path length against terrain cost through a configurable traversability weight, allowing the robot to favor more traversable detours over shorter but rougher routes.

**Where it goes on the page**

Every paragraph is on the page word for word, under "Go2 Terrain-Aware Navigation", "Probabilistic elevation mapping and system architecture", "Traversability-aware path planning and trajectory tracking". Nothing needs to move.

### NMPC-WBC Legged Controller

Page: [`/nmpc-wbc-controller/`](https://www.aidanrc.com/nmpc-wbc-controller/) · Status: **Already on the page** · Source note in `projects.json`: current detailed project description (new project)

**Short card text**

> Rough-terrain locomotion for the Unitree Go2 in ROS 2 Jazzy, combining contact-aided state estimation, gait and foothold planning, nonlinear model predictive control and whole-body control.

**Longer description, exact text**

> For EECE 5550 Mobile Robotics, we developed a modular, terrain-aware locomotion stack for the Unitree Go2 in ROS 2 Jazzy and Gazebo, integrating contact-aided state estimation, gait and foothold planning, centroidal nonlinear model predictive control (NMPC) and whole-body control (WBC). We evaluated our custom controller against a hybrid implementation and the Legubiao baseline on a 16-waypoint rough-terrain course.
>
> Andrew Schwebel, Matt Geisel and I developed a hierarchical locomotion and control stack for the simulated Unitree Go2. My work encompassed the system architecture, mathematical formulation, software development and integration of the state estimator, locomotion reference, NMPC and WBC with our companion navigation stack.
>
> Our custom contact-aided error-state Kalman filter (ESKF) fused inertial measurements with joint kinematics and foot-contact information to estimate the robot's base pose and velocity. We also incorporated FAST-LIO odometry corrections to mitigate accumulated drift.
>
> The locomotion reference generated the desired body motion, gait schedule and planned footholds. The terrain-aware foothold planner refined nominal touchdown positions using the elevation map, evaluating candidate footholds based on terrain geometry and feasibility while limiting abrupt changes during swing. The resulting foothold and body references informed the NMPC, with the contact schedule coordinating stance and swing trajectories.

**Where it goes on the page**

Every paragraph is on the page word for word, under "NMPC-WBC Legged Controller", "From a route to twelve joints", "Terrain-aware locomotion reference". Nothing needs to move.

### Mass-Adjustable RC Race Car

Page: [`/mass-adjustable-rc-race-car/`](https://www.aidanrc.com/mass-adjustable-rc-race-car/) · Status: **Already on the page** · Source note in `projects.json`: current detailed project description (new project)

**Short card text**

> An RC race car with adjustable center of mass and track width for studying load transfer, featuring telemetry, IMU odometry and experimental sensor fusion.

**Longer description, exact text**

> For our Northeastern Mechanical Engineering Capstone, Team 15 designed and developed a mass-adjustable, instrumented RC race car to investigate and visualize vehicle load transfer and its effects on handling. The platform used a modified Traxxas chassis with adjustable center of mass and track width, with an adjustable wheelbase explored during the design phase. It was intended as a teaching platform for ME 4690, Fundamentals of High-Performance Road Vehicle Dynamics.
>
> Our design explored adjustable center of gravity, track width and wheelbase. The completed prototype used a two-axis sliding rail with interchangeable weight baskets for mass distribution, plus custom wheel spacers for track width. A telescoping wheelbase was investigated but was not part of the demonstrated minimum viable prototype.
>
> My primary contribution was developing onboard telemetry and state-estimation software. A Raspberry Pi 4B acquired acceleration and orientation measurements from a BNO055 9-DOF absolute orientation IMU, while an Arduino Nano measured the steering receiver's pulse width without interfering with manual RC control. The software recorded sensor measurements, steering inputs and estimated vehicle motion for subsequent analysis. An optional GPS HAT was explored as an additional position-measurement source.

**Where it goes on the page**

Every paragraph is on the page word for word, under "Mass-Adjustable RC Race Car", "Designing a configurable chassis", "Data acquisition and instrumentation". Nothing needs to move.

### Robotics Mechanics & Control

Page: [`/robotics-mechanics-control/`](https://www.aidanrc.com/robotics-mechanics-control/) · Status: **Already on the page** · Source note in `projects.json`: current detailed project description (new project)

**Short card text**

> Kinematic and workspace analysis of an underactuated gripper in CAD and MATLAB, alongside forward and numerical inverse kinematics of a UR5e arm in Python and MuJoCo.

**Longer description, exact text**

> For ME 5250 Robotics Mechanics & Control, I completed two projects exploring robot kinematics: the motion analysis of a two-degree-of-freedom underactuated hand mechanism, and the spatial forward and inverse kinematics of a six-degree-of-freedom UR5e robotic arm. The projects combined mathematical derivation, numerical analysis, CAD modeling, prototyping and simulation.
>
> A 2-DOF five-bar linkage per finger inspired by the ROBOTIQ 2F and Proteus grippers. I modeled and 3D printed the linkage, derived the mobility and analytical forward kinematics, and plotted the reachable workspace in MATLAB. The printed demonstrator validates linkage geometry, not powered underactuation: the proposed gear coupling and torsional springs were not installed.
>
> For the six-joint UR5e, I derived spatial forward kinematics using Denavit–Hartenberg parameters and homogeneous transforms, implemented iterative Newton inverse kinematics in Python using a Jacobian pseudoinverse, and evaluated pose error and convergence over a circular end-effector trajectory. I compared the analytical forward kinematics against MuJoCo and visualized the resulting joint motion.

**Where it goes on the page**

Every paragraph is on the page word for word, under "Robotics Mechanics & Control", "Motion Analysis of a 2-DOF Underactuated Gripper", "Kinematics of a Spatial 6-DOF UR5e Robot Arm". Nothing needs to move.

### Husky Carbon — Multimodal Locomotion and Navigation

Page: [`/silicon-synapse-lab/`](https://www.aidanrc.com/silicon-synapse-lab/) · Status: **Already on the page** · Source note in `projects.json`: Owner-approved Husky Carbon technical sections

**Short card text**

> Research on Husky Carbon, a biomimetic quadruped combining ground and aerial locomotion, focusing on Gazebo modeling, model-based control and autonomous navigation.

**Longer description, exact text**

> During my undergraduate research at Professor Alireza Ramezani’s Silicon Synapse Lab at Northeastern’s Institute for Experiential Robotics, I worked on Husky Carbon, a biomimetic multimodal quadrupedal robot capable of walking, trotting, running and flying in simulation. My research involved model-based locomotion, multimodal control, perception and autonomous navigation, using Gazebo 11, ROS Noetic, RViz, Ubuntu 20.04 and ArduPilot.
>
> Alongside master's student Frank Laubach, I adapted an existing OCS2-based NMPC and whole-body controller for Husky Carbon, using Pinocchio for robot kinematics and ArduPilot for flight. I worked on the URDF model and its Gazebo plugins, modelling passive leg dynamics, refining the inertial properties initially generated from SolidWorks, tuning actuator PID gains and simulating contact friction and damping.
>
> I developed a Python ROS keyboard controller supporting simultaneous key inputs, publishing commands for legged locomotion. I worked with ArduPilot, MAVROS and DroneKit to achieve analogous flight control. We integrated ground and aerial motion into a unified interface and demonstrated both manual keyboard and waypoint control in Gazebo.
>
> I explored adapting the Multi-Morphobot (M4) A* planner to Husky Carbon with different traversal costs for ground locomotion and flight. I integrated Intel RealSense depth-camera and IMU plugins into the URDF and explored CuPy elevation mapping for terrain-aware navigation. Working alongside Ph.D. student Kevin Wu on Ubuntu 22.04 Jammy, I worked on migrating the packages from ROS Noetic to ROS 2 Humble.

**Where it goes on the page**

Every paragraph is on the page word for word, under "Working on "Husky Carbon"", "Modelling and multimodal control", "Perception and autonomous navigation". Nothing needs to move.

### Unitree G1 — Motion Retargeting and Behavior Cloning

Page: [`/unitree-g1-motion-retargeting/`](https://www.aidanrc.com/unitree-g1-motion-retargeting/) · Status: **Already on the page** · Source note in `projects.json`: Owner-approved experience and combined project copy; Python IK correction; current project in progress

**Short card text**

> An ongoing humanoid behavior-cloning project using OptiTrack motion capture, General Motion Retargeting, Python inverse kinematics and MuJoCo, with MJLab under exploration.

**Longer description, exact text**

> I began working on a behavior-cloning project for the Unitree G1 humanoid, utilizing human motion captured with OptiTrack as reference data. I completed the General Motion Retargeting (GMR) workflow and my numerical inverse kinematics implementation in Python, using MuJoCo to visualize the retargeted motions. I have since begun exploring MJLab for training reinforcement learning policies to track these reference motions. The project remains in progress, with a graduate student in Professor Seth Hutchinson's lab serving as my point of contact. I plan to share the completed work with Professor Alireza Ramezani, as agreed with him.
>
> The motion-retargeting objective is to translate demonstrated human motion into configurations the humanoid can execute. Numerical inverse kinematics maps target positions and orientations to robot joint configurations while accounting for the differences between the human and robot kinematics. MuJoCo provides a way to inspect the resulting robot motion before considering hardware transfer.
>
> The broader objective is to use retargeted demonstrations as training data for an imitation-learning policy. Motion retargeting and visualization are distinct from policy training. I have begun exploring MJLab; I have not yet presented validated behavior-cloning results or a hardware demonstration.

**Where it goes on the page**

Every paragraph is on the page word for word, under "Unitree G1 — Motion Retargeting and Behavior Cloning", "Motion capture and retargeting", "From demonstrations to imitation learning". Nothing needs to move.

### NU-Tron · NULondon Robotics Club — UniBots UK 2023

Page: [`/unibots-uk-2023/`](https://www.aidanrc.com/unibots-uk-2023/) · Status: **Already on the page** · Source note in `projects.json`: Owner-approved revision of original listing

**Short card text**

> As founder and President of Northeastern University London’s Robotics Club, I helped build and program NU-Tron using Fusion 360, Python and computer vision.

**Longer description, exact text**

> As founder and President of the Northeastern University London Robotics Club, I worked with a team of four to secure funding, design and build a robot called NU-Tron in Fusion 360, and program it using Python. We competed in UniBots UK, an intercollegiate robotics competition hosted by the University of Cambridge, placing first against 14 schools, including the University of Cambridge and King's College London. We won approximately $800 in prize money.

**Where it goes on the page**

Every paragraph is on the page word for word, under "NORTHEASTERN UNIVERSITY LONDON ROBOTICS CLUB (UNIBOTS UK 2023)". Nothing needs to move.

### Sinkers · MIT BWSI AUV Challenge

Page: [`/mit-bwsi-auv-challenge/`](https://www.aidanrc.com/mit-bwsi-auv-challenge/) · Status: **Covered** · Source note in `projects.json`: original listing (proofread)

**Short card text**

> Python image processing and autonomy logic for a modified Bluefin Sandshark AUV navigating a buoy field using a Raspberry Pi camera.

**Longer description, exact text**

> In a 4-week summer course at MIT Lincoln Labs BeaverWorks Summer Institute, my team and I programmed a modified AUV Bluefin Sandshark to autonomously navigate a buoy field course using a Raspberry Pi 4B & Legacy PiCamera, utilizing OpenCV, Matplotlib, Pandas, NumPy and other Python libraries.

**Where it goes on the page**

The opening three paragraphs of the page already give the course, the length, the vehicle, the Raspberry Pi 4B, the legacy PiCamera and the four named libraries. The page title names the BeaverWorks Summer Institute. Nothing is lost.

### NEST

Page: [`/nest/`](https://www.aidanrc.com/nest/) · Status: **Covered** · Source note in `projects.json`: original listing (updated role and tense)

**Short card text**

> Research on cooperative lunar exploration with MiniCOBRA snake robots. I led SolidWorks mechanical development and fabrication, alongside ROS 2 and Gazebo modeling.

**Longer description, exact text**

> I initially co-led a robotics club through the SEDS Northeastern umbrella organization, working on multi-agent collaboration of multiple snake "mini-COBRA" robots (miniature versions of the COBRA robot from Silicon Synapse Lab, which this club is affiliated with), designing the robot in SolidWorks, assembling the robot using 3D printed parts, as well as modelling the robots in ROS 2 with Gazebo simulation. In October 2026, I became the lead of NEST.

**Where it goes on the page**

"What is NEST?" has the co-lead history, the October 2026 change, SEDS and the lab affiliation. "From CAD to hardware" has SolidWorks, 3D printing, ROS 2 and Gazebo. Nothing is lost.

### MIT BWSI Build-A-CubeSat

Page: [`/mit-bwsi-tainternship-build-a-cubesat/`](https://www.aidanrc.com/mit-bwsi-tainternship-build-a-cubesat/) · Status: **Decision needed** · Source note in `projects.json`: original listing (name spelling aligned with detailed page)

**Short card text**

> MIT BWSI teaching assistantship developing CubeSat sensor-fusion software, CAD models and Raspberry Pi payload labs, and guiding students' design and programming.

**Longer description, exact text**

> In the summer of 2022, I was an intern / teaching assistant for the MIT Lincoln Labs BeaverWorks Summer Institute's 'Build-a-CubeSat' program. Working under one of the best instructors ever, Ph.D. candidate Madeleine Schroeder from the Space Propulsion Lab at MIT, I worked to help instruct and guide around twenty students in modeling, building, programming and testing their Raspberry Pi-based CubeSats.

**Where it goes on the page**

Two things differ from the page. (1) The description says "around twenty students"; the page says "24 highly intelligent and motivated students". (2) The praise "one of the best instructors ever" and the phrase "modeling, building, programming and testing their Raspberry Pi-based CubeSats" are only here.

Suggested place: the first paragraph of the page, after the sentence that introduces Madeleine Schroeder. Suggested wording, using your own phrases: "Working under one of the best instructors ever, I helped instruct and guide the students in modeling, building, programming and testing their Raspberry Pi-based CubeSats." Confirm the student count first.

### VEX Robotics

Page: [`/vex-robotics/`](https://www.aidanrc.com/vex-robotics/) · Status: **Covered** · Source note in `projects.json`: original listing (verbatim)

**Short card text**

> Designed, built and programmed the Bucs Robot and Phoebe for VEX competitions as a member and later captain of Bucs Robotics 2621A.

**Longer description, exact text**

> I was a member and later the captain of my VEX Robotics Team, Bucs Robotics 2621A, where we designed, built and programmed our robots, "The Bucs Robot" and "Phoebe," for their respective VEX Competitions.

**Where it goes on the page**

The first paragraph of the page has the member-to-captain history, both robots, and designing, building and programming them for competition. Nothing is lost.

### RoboSail

Page: [`/robosail/`](https://www.aidanrc.com/robosail/) · Status: **Decision needed** · Source note in `projects.json`: original listing (proofread)

**Short card text**

> An Arduino Mega-based RC sailboat with wind sensing, sail and rudder control, semi-autonomous sail adjustment and autonomous wind-following.

**Longer description, exact text**

> One of my favorite projects, RoboSail was a project I worked on in my junior year of high school for my Robotics & Engineering III Course. The idea was to take an RC sailboat (with an Arduino Mega, an RC receiver, a wind speed and wind direction sensor, a winch to control the sail, and a simple servo to control the rudder) and make it able to autonomously sail on its own, so that it is able to adjust its sail on its own to be in the optimum direction based on the wind. I ran two programs on it, one where I controlled the robot remotely with a common RC controller used for model airplanes, where the sail adjusted to match the wind so that it went in the desired direction, or a fully autonomous program, where the robot 'followed the wind.'

**Where it goes on the page**

Only here: "One of my favorite projects"; the "common RC controller used for model airplanes"; and the remote-control mode in which "the sail adjusted to match the wind so that it went in the desired direction". The two texts also differ on hardware: this one lists a wind speed sensor as part of the boat, while the page says "The original design also considered wind-speed sensing."

Suggested place: the opening sentence for "One of my favorite projects", and the second paragraph, beside the semi-autonomous program, for the controller detail. Confirm whether the speed sensor was fitted before moving that part.

### Project Arcturus

Page: [`/project-arcturus-personal-robot/`](https://www.aidanrc.com/project-arcturus-personal-robot/) · Status: **Covered** · Source note in `projects.json`: Original listing, adapted to distinguish the original version from the separate Cornerstone project

**Short card text**

> An early mobile robotics project from the iDTech robotics lab at MIT, exploring embedded programming, machine vision and control with Arduino and OpenMV.

**Longer description, exact text**

> This is a personal robotics project I started in my freshman year, consisting of an Arduino UNO (RedBoard) and an OpenMV camera programmed in Python, communicating using UART, to track an image template and follow it utilizing a PID controller.

**Where it goes on the page**

The first paragraph and "Tracking the letter A" have the freshman-year start, the Arduino Uno (RedBoard), the OpenMV camera in Python, UART, template tracking and the PID controller. Nothing is lost.

### Cornerstone Surveillance Robot

Page: [`/cornerstone-surveillance-robot/`](https://www.aidanrc.com/cornerstone-surveillance-robot/) · Status: **Already on the page** · Source note in `projects.json`: Owner-approved Cornerstone introduction and hardware description

**Short card text**

> A mobile robotics prototype for Northeastern's Cornerstone of Engineering II course in London, using Raspberry Pi and computer vision, related to Project Arcturus and NU-Tron.

**Longer description, exact text**

> During my first year at Northeastern University London through the NUBound program, I worked alongside Sergio Loza and John O'Donnel on a mobile surveillance robot for our Spring 2023 Cornerstone of Engineering final project. This project expanded upon the ideas I first explored with Project Arcturus, while adapting software from the NU-London Robotics Club robot. We programmed the robot in Python on a Raspberry Pi 4B using a legacy PiCamera.
>
> The robot used a two-axis servo swivel to orient the camera, ultrasonic range sensors, an L298N motor driver and a four-wheel drivetrain. The software was organized into separate modules for image processing, camera mount control, drive motors and ultrasonic sensing. The robot successfully followed the colour red.

**Where it goes on the page**

Every paragraph is on the page word for word, under "Cornerstone Surveillance Robot", "Hardware and colour tracking". Nothing needs to move.

### NUWave

Page: [`/nuwave/`](https://www.aidanrc.com/nuwave/) · Status: **Already on the page** · Source note in `projects.json`: current detailed page (original listing was a stub)

**Short card text**

> SolidWorks thruster, attachment and gripper design for Northeastern’s MATE team, alongside fabrication, waterproofing, wiring and 3D printing for a smaller ROV.

**Longer description, exact text**

> I joined the NURobotics Club MATE robotics team, NUWave, at the beginning of my second year. As a member of the mechanical team, I worked on SolidWorks models for attachments and parts of the robot's assemblies.
>
> During the first semester of my second year, I worked on a smaller side project, building a simpler remotely operated vehicle (ROV) from scratch. I worked on waterproofing, wiring and soldering the motors, as well as 3D printing parts for a robot designed to collect objects underwater.
>
> The MATE competition challenges student teams to build remotely operated vehicles for underwater missions. My work focused on the manipulator and propulsion systems, modelling a thruster, designing attachments and developing an early gripper design in CAD.

**Where it goes on the page**

Every paragraph is on the page word for word, under "NUWave", "Mechanical design". Nothing needs to move.

### ARM-adillo

Page: [`/arm-adillo/`](https://www.aidanrc.com/arm-adillo/) · Status: **Covered** · Source note in `projects.json`: original listing (verbatim)

**Short card text**

> A backflipping robot exploring torque, balance and motor-driven mechanisms, designed and built using TETRIX components.

**Longer description, exact text**

> This is a robotics project I worked on in my senior year of high school, where I tried and succeeded in making a robot that could complete a backflip precisely and accurately.

**Where it goes on the page**

"Making a robot backflip" has the senior-year timing and the result. The only wording difference is "precisely and accurately" here and "successfully and precisely" on the page.

### TileMap

Page: [`/tilemap-sfml-project/`](https://www.aidanrc.com/tilemap-sfml-project/) · Status: **Already on the page** · Source note in `projects.json`: Owner-approved revision of original detail page

**Short card text**

> A C++/SFML map editor inspired by EZ-Shop, extended into AStarTileMap to visualize A*, Dijkstra’s, breadth-first and depth-first search, and terrain-aware planning.

**Longer description, exact text**

> TileMap is a map creator I originally developed for my EZ-Shop startup as a way to create a map of a grocery store and have a user navigate through the aisles. However, I was inspired to turn it into a more general map creator (such as for RPG games) and revamped it into an interesting and complex program. In this program, you are able to click on tiles to turn them into walls, make a maze or arena, save configurations, load previous configurations, and control a user in that map.

**Where it goes on the page**

Every paragraph is on the page word for word, under "TileMap". Nothing needs to move.

### Compressing Garbage Can

Page: [`/compressing-garbage-can/`](https://www.aidanrc.com/compressing-garbage-can/) · Status: **Already on the page** · Source note in `projects.json`: ME4550 team design proposal and component design report, Spring 2025

**Short card text**

> A portable household trash compactor design study using a motor-driven power screw, scissor jack and compression plate, with component and structural analysis.

**Longer description, exact text**

> For ME4550 Mechanical Engineering Design at Northeastern University, our five-member team developed a concept for an affordable, portable household trash compactor. The proposed mechanism uses a motor-driven power screw to move a scissor jack and compression plate, with hinged access for disposal.
>
> Our design proposal explored several configurations before selecting the screw-driven mechanism. We considered the arrangement of the compression plate, access to the container, portability, ease of use and the mechanical load path.
>
> The team analyzed the proposed compression plate, scissor arms, fasteners and power screw using free-body diagrams and static loading assumptions. The report includes power-screw torque and efficiency calculations, buckling and fatigue checks, material selection and safety-factor calculations.
>
> The available coursework documents establish the proposed design and engineering analysis. They do not establish a fabricated or tested final prototype, so the project is presented here as a team design study.

**Where it goes on the page**

Every paragraph is on the page word for word, under "Compressing Garbage Can", "Concept and requirements", "Component engineering", "Design status". Nothing needs to move.

### Quadruped Leg Structural Analysis & Design Optimization

Page: [`/quadruped-leg-structural-analysis/`](https://www.aidanrc.com/quadruped-leg-structural-analysis/) · Status: **Already on the page** · Source note in `projects.json`: ME4508 team design report draft and convergence analysis, Spring 2025

**Short card text**

> SolidWorks modeling and Abaqus finite-element analysis of a quadruped leg to investigate material removal, stress and displacement under static standing loads.

**Longer description, exact text**

> For ME4508 at Northeastern University, our two-person team analyzed the structure of a quadruped robot leg. We created and compared SolidWorks assemblies of the original and material-removed designs and explored how geometric changes affected the leg under a static standing-load case.
>
> Our design iteration removed material from the original geometry while retaining the mechanical layout. The models supplied the geometry for the finite-element study.
>
> We used Abaqus to assign materials, loads and boundary conditions and mesh the leg. Mesh-convergence analysis examined the sensitivity of the numerical solution to mesh refinement. The report compared displacement, von Mises stress and reaction forces for the original and revised geometries.
>
> The project illustrates the use of structural simulation to inform geometric optimization. The available report is a draft with inconsistent numerical inputs, so this page describes the method and geometry without reporting unverified quantitative performance improvements or physical validation.

**Where it goes on the page**

Every paragraph is on the page word for word, under "Quadruped Leg Structural Analysis & Design Optimization", "Original and revised geometry", "Finite-element modeling and convergence", "Design evaluation". Nothing needs to move.

### GraphSimulator

Page: [`/graphsimulator/`](https://www.aidanrc.com/graphsimulator/) · Status: **Already on the page** · Source note in `projects.json`: Owner-provided original coursework report and public source repository

**Short card text**

> An interactive C# and Unity visualizer for constructing undirected graphs, placing vertices and connecting edges, with an experimental A* pathfinding implementation.

**Longer description, exact text**

> For my Discrete Structures AE3 coursework at Northeastern University in December 2022, I developed an interactive 2D graph visualizer using Unity and C#. The project explored how undirected graphs, vertices, edges and graph-search algorithms could be represented visually and translated into software. It was released in January 2023.
>
> I created a graphical interface providing modes for placing ordinary, start and end nodes and connecting pairs of vertices. The nodes are represented by cyan, green and red markers, respectively. Nodes store their neighbours, and the application draws white lines to represent undirected edges. This was the completed interactive demonstration.
>
> I explored A* by implementing distance-based cost functions, open and closed node lists, neighbour traversal and parent references. Although graph creation was demonstrated, the original coursework reported a NullReferenceException in the pathfinding visualization. The prototype did not establish a correct shortest-path solution; a highlighted route cannot be inferred from these screenshots.

**Where it goes on the page**

Every paragraph is on the page word for word, under "GraphSimulator", "Constructing undirected graphs", "Experimental A* pathfinding". Nothing needs to move.

### Calculus III Graph Project

Page: [`/calculus-iii-graph-project/`](https://www.aidanrc.com/calculus-iii-graph-project/) · Status: **Already on the page** · Source note in `projects.json`: Owner-approved proofreading of original detail page

**Short card text**

> A Python graphing application for my self-designed Calculus III curriculum, visualizing multivariable functions, partial derivatives and numerical double integrals.

**Longer description, exact text**

> This is a small project I worked on in my senior year of high school as part of my Calculus III self-study class, where I proposed a curriculum and learned material on my own for a class that was not offered at my school. This was my final project to demonstrate my knowledge.

**Where it goes on the page**

Every paragraph is on the page word for word, under "Multivariable Calculus (CALC III) Graphing Project for my Senior Year of High School". Nothing needs to move.

### Cabinator

Page: [`/cabinator-senior-project/`](https://www.aidanrc.com/cabinator-senior-project/) · Status: **Already on the page** · Source note in `projects.json`: Original detail page (repository now public)

**Short card text**

> An Arduino Mega-based robot built for Robotics & Engineering IV using repurposed FRC metal components and custom motor-control software.

**Longer description, exact text**

> This was a project for my Robotics & Engineering IV class in my senior year of high school. Unfortunately, the images taken of this project were corrupted, but it implemented an Arduino MEGA, old FRC steel and aluminium parts, four FRC motors, and two FRC motor controllers. However, the code can be found in the GitHub Repo linked to the button below.

**Where it goes on the page**

Every paragraph is on the page word for word, under "Cabinator". Nothing needs to move.

### EZ-Shop

Page: [`/ez-shop-llc-start-up/`](https://www.aidanrc.com/ez-shop-llc-start-up/) · Status: **Covered** · Source note in `projects.json`: Owner-approved proofreading of original listing

**Short card text**

> A NECINA YES 14.0 grocery-store pathfinding and location-based advertising startup concept, later explored through the Grocify Android prototype and TileMap.

**Longer description, exact text**

> In my sophomore year of high school, I attended the NECINA YES 14.0 Entrepreneurship course and business plan competition, where we (a team of six) founded a real startup with the help of mentors, created a website, made a business plan, a demo product, and competed in a business plan competition hosted by judges and angel investors. Our product, the EZ-Shop Grocery Store Pathfinding App, mapped the quickest route through a grocery store, as well as proposing personalized ads tied to physical locations of products that the client may be interested in. We won second place in the business plan competition (including an $800 cash prize), as well as the Most Innovative award, alongside connecting with investors.

**Where it goes on the page**

The long opening paragraph has the course, the team of six, the mentors, the website, the demo, the pathfinding and advertising idea, second place, the $800 prize and the Most Innovative award. That paragraph is long and mentions the team twice, so split it into two when you next edit the page.

### DriverJolt

Page: [`/driverjolt-llc-start-up/`](https://www.aidanrc.com/driverjolt-llc-start-up/) · Status: **Covered** · Source note in `projects.json`: Owner-approved proofreading of original listing (prototype qualification retained)

**Short card text**

> A NECINA YES 15.0 wearable technology concept using physiological data to estimate driver drowsiness and provide tactile alerts.

**Longer description, exact text**

> In high school, I attended the NECINA YES 15.0 Entrepreneurship course and business plan competition, where we (a team of six) founded a real startup with the help of mentors, created a website, made a business plan, a demo product, and competed in a business plan competition hosted by judges and angel investors. Our startup was called DriverJolt, an app for the Apple Watch (and then a physical watch demo product), which was intended to monitor the client's heart rate and other vital data to determine based on data when the user becomes drowsy and to alert the user softly with a PID-controlled vibration where the intensity "Jolt Factor" is proportional to the "Driver Drowsiness Level" of the user. The concept was demonstrated as a prototype, not a medically validated diagnostic device.

**Where it goes on the page**

The page has the course, the team of six, the Apple Watch idea and physical demonstration, the PID-controlled vibration with its "Jolt Factor", and the statement that it was not medically validated. Only the word "softly" is missing.

### NURobotics Robot Dog

Page: [`/robot-dog/`](https://www.aidanrc.com/robot-dog/) · Status: **Covered** · Source note in `projects.json`: owner-approved proofreading

**Short card text**

> Mechanical design and fabrication of a student quadruped, including SolidWorks modeling and CNC machining of custom drive components.

**Longer description, exact text**

> I was part of the mechanical team for the Robot Dog club within the NURobotics umbrella organization, working on SolidWorks modelling, overall design, and machining parts for the quadruped robot's custom drives, along with other tasks as they arose.

**Where it goes on the page**

The first paragraph has the same facts in nearly the same words. Nothing is lost.

### URSULA

Page: [`/ursula/`](https://www.aidanrc.com/ursula/) · Status: **Covered** · Source note in `projects.json`: owner-approved proofreading

**Short card text**

> An octopus-inspired inflatable soft robot proposed for lunar construction and manipulation in Northeastern SEDS’ 2024 NASA BIG Idea Challenge submission.

**Longer description, exact text**

> I worked on a submission for the NASA BIG Idea Challenge (2024) for a soft robotics application called URSULA. It was unfortunately not accepted, so we didn't proceed to the competition, but the experience of working on our initial design and submission was exciting!

**Where it goes on the page**

The first paragraph has the same facts in nearly the same words. Nothing is lost.
