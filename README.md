# Aidan Carrier — Robotics Portfolio

A static recreation of aidanrc.com in black and red, with upright rectangular photographs and four page tabs: About, Projects, Experience, and Contact. The name links to Home. Experience presents brief research, engineering, and leadership summaries; a separate CV tab is deferred. The original dated résumé link remains on About.

Google Drive is the content master. The editorial document owns adapted copy, navigation decisions, and News. Original Website/Projects documents own the project narratives. The site publishes a manual snapshot, not a live Drive connection.

- Website folder: https://drive.google.com/drive/folders/1-Qe85g-5R8Hw7f57jlKhct5KyjDfAwDz
- Editorial copy: https://docs.google.com/document/d/1R1VWFlhlfBuxeaFUQt1ecoOJzgFhYnLbXd-fOjZOgQ4/edit
- News presentation reference: https://hojae-io.github.io/

The site has a homepage, four main pages, and twenty project pages. `content-manifest.json` maps content to its Drive source. Static files publish from the root of main through GitHub Pages. The contact form opens a draft in the visitor’s mail app; it does not send messages from a server.

`site.css` and `site.js` implement presentation and browser-local interactions. The `recreate_site.py` generator in the Sites source checkout produces the HTML from the published project snapshot. Refresh copy from Drive before regenerating and publishing. Preserve stable project paths and earlier `#project=` links.

Project images combine recovered aidanrc.com media with matched Maker Portfolio originals, NEST prototype photographs, Gazebo simulation, and RViz screenshots. `media-provenance.json` records their Drive sources and match evidence. Image hover effects preserve fixed rectangular frames and respect reduced-motion preferences. Husky Carbon photograph: Silicon Synapse Lab. UniBots competition photography: Cambridge University. Videos remain hosted by their original YouTube channels.

### Project gallery and icon sources

- NU-Tron assembly and MiniCOBRA workshop photos come from the project folders in Google Drive. The NU-Tron vision examples come from [NURobotics-London-Robot](https://github.com/ArcKnight01/NURobotics-London-Robot), and the two buoy frames come from [Sinkers](https://github.com/22BobbyW/Sinkers).
- Go2 estimation and control diagrams come from [NMPC-WBC-legged-controller](https://github.com/ArcKnight01/NMPC-WBC-legged-controller). The elevation and roughness comparisons come from the EECE555x_Project_Diagrams final report plots on GitLab.
- The [Silicon Synapse Lab](https://siliconsynapse.sites.northeastern.edu/) lists eight lab sponsors. These credits apply to the lab as a whole.
- GitHub buttons reuse the original NU-Tron mark. Other button icons come from [Bootstrap Icons](https://icons.getbootstrap.com/) under the [MIT license](assets/icons/LICENSE.txt).

- Mass-Adjustable RC Race Car: original Capstone Day (April 14, 2026) and prototype photographs, driving footage from Drive, plus design review figures and engineering details from the [public capstone repository](https://github.com/ArcKnight01/Capstone-II-Mass-Adjustable-RC-Car-Project).
