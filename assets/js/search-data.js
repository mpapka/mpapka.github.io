// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-news",
          title: "news",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/news/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-people",
          title: "people",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/people/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "Curriculum vitae of Michael E. Papka, with interactive career, publication, funding, research theme and collaborator charts.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "post-some-thoughts-on-ai-and-education",
        
          title: "Some thoughts on AI and Education",
        
        description: "On AI as a new tool in the classroom, what it changes for students and for faculty, and what stays true about teaching when one sits on every desk.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/ai/";
          
        },
      },{id: "post-the-long-and-winding-road",
        
          title: "The Long and Winding Road",
        
        description: "The Department of Energy&#39;s Aurora supercomputer enters full production at the Argonne Leadership Computing Facility, opening to the broader research community.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/aurora-goes-into-production/";
          
        },
      },{id: "post-coming-home-to-a-special-place",
        
          title: "Coming Home to a Special Place",
        
        description: "The University of Illinois Chicago has named me the fifth Director of the Electronic Visualization Laboratory, the interdisciplinary research lab that produced the original CAVE virtual reality system.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/evl-director-appointment/";
          
        },
      },{id: "post-worlds-colliding-at-the-lab",
        
          title: "Worlds Colliding at the Lab",
        
        description: "On hosting Rolling Stones bassist Darryl Jones at Aurora, a lifetime of shows and festivals, and what happens when the music half of your life and the science half finally share a hallway.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/darryl-jones-aurora-tour/";
          
        },
      },{id: "post-building-an-instrument-other-people-get-to-use",
        
          title: "Building an instrument other people get to use",
        
        description: "On testbeds as research instruments, the Array of Things lineage, and democratizing access to the computing continuum.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/nsf-sage-continuum-testbed-award/";
          
        },
      },{id: "post-why-visualization-still-matters-in-the-age-of-ai",
        
          title: "Why visualization still matters in the age of AI",
        
        description: "On the part of the pipeline a model can&#39;t do for you. Even when AI generates more candidates than any person can read, someone still has to look, share, and decide.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/chemograph-eurovis-honorable-mention/";
          
        },
      },{id: "post-there-is-a-national-lab-twenty-two-miles-from-chicago",
        
          title: "There is a national lab twenty-two miles from Chicago",
        
        description: "On who advanced computing is for, why a city magazine feature mattered more than another trade-press piece, and what it means that most Chicagoans haven&#39;t heard of Argonne.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/aurora-chicago-magazine-feature/";
          
        },
      },{id: "post-a-step-back-into-physics-by-way-of-computing",
        
          title: "A step back into physics, by way of computing",
        
        description: "On interdisciplinary work, the way careers loop back to old interests, and a DOE training grant that lands me close to where I started.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/c2thep2-doe-training-grant/";
          
        },
      },{id: "post-what-science-looks-like-when-the-silos-come-down",
        
          title: "What science looks like when the silos come down",
        
        description: "On the next decade of computational science, where simulation, data, and AI stop living in separate buildings, and what a Gordon Bell prize signals about that direction.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/gordon-bell-special-prize-virus-variants/";
          
        },
      },{id: "post-teaching-the-systems-by-letting-students-touch-them",
        
          title: "Teaching the systems by letting students touch them",
        
        description: "On the limits of pure lecture mode for data systems and advanced computing, and what changes when students can actually run the thing.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/nsf-fount-cybertraining-grant/";
          
        },
      },{id: "post-outreach-art-and-three-minutes-of-radio",
        
          title: "Outreach, art, and three minutes of radio",
        
        description: "On the value of public outreach, the discipline of three-minute formats, and why STEAM&#39;s A is doing real work.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/sound-of-science-radio-series/";
          
        },
      },{id: "post-iit-team-competes-surges-in-annual-cluster-challenge",
        
          title: "IIT team competes, surges in annual cluster challenge",
        
        description: "An IIT student team placed fourth in an annual 48-hour competition that challenges young computer scientists to tune and run a series of high-performance computing codes, non-stop, on a small cluster they build from their own design. The team of… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/iit-team-competes-surges-in-annual-cluster-challenge/";
          
        },
      },{id: "post-argonne-coding-campers-class-of-2015",
        
          title: "Argonne coding campers, class of 2015",
        
        description: "In July, I participated in Argonne’s first summer coding camp, a computer science education opportunity attended by 42 local high school students and organized in partnership with the DuPage County chapter of the Afro-Academic, Cultural, Technological and Scientific Olympics (ACT-SO).… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/argonne-coding-campers-class-of-2015/";
          
        },
      },{id: "post-cooley-more-memory-faster-results",
        
          title: "Cooley: more memory, faster results",
        
        description: "Today at ALCF, a powerful new cluster with terabytes of RAM and GPU memory stands ready to meet our user community’s data analysis needs. Cooley, the follow-on system to Tukey, will support more exploration capabilities, including in-situ analysis and unprecedented… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/cooley-more-memory-faster-results/";
          
        },
      },{id: "post-aurora-is-coming-step-one-theta",
        
          title: "Aurora is coming. Step one: Theta",
        
        description: "After much anticipation, the Department of Energy recently announced that industry partners Intel and Cray would be delivering Argonne’s next supercomputer, Aurora. The new system will be a first-of-its-kind product from the market-leading chipmaker and the renowned computer manufacturer, and… Read",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/aurora-is-coming-step-one-theta/";
          
        },
      },{id: "post-summer-training-to-the-extreme",
        
          title: "Summer training to the extreme",
        
        description: "Applications are now being accepted for two noteworthy summer training programs in Chicago aimed at cultivating future computational scientists. Both opportunities offer intensive, hands-on training on multiple topics, and access to leading experts currently working in the extreme-scale computing sp",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/summer-training-to-the-extreme/";
          
        },
      },{id: "post-happy-new-year",
        
          title: "Happy New Year!",
        
        description: "New Frontiers in Leadership Computing, part two of the CiSE Special Issue on Leadership Computing, is out and features four more boundary-pushing examples of research at the high-end of scientific computing: a scalable solver for aerospace industry work, a novel… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/happy-new-year/";
          
        },
      },{id: "post-enter-the-parallel-workflow",
        
          title: "Enter the parallel workflow",
        
        description: "Experimentalists from all over the world visit Argonne each year to use the ultra-bright X-ray photon beams produced here to peer inside materials. Research teams with beamline reservations, or ‘beamtime,’ are expected to set up, calibrate the detector, and man… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2014/enter-the-parallel-workflow/";
          
        },
      },{id: "post-cise-publishes-first-issue-dedicated-to-leadership-computing",
        
          title: "CiSE publishes first issue dedicated to Leadership Computing",
        
        description: "Advances in Leadership Computing, the first of a two-part CiSE Special Issue on Leadership Computing, is now available online. In two consecutive publications, this special issue will explore nine projects that are using leadership systems to expand the frontiers of… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2014/cise-publishes-first-issue-dedicated-to-leadership-computing/";
          
        },
      },{id: "post-bug-data-is-big-data",
        
          title: "Bug data is big data",
        
        description: "Digitized museum collections are the next ‘big data’ dataset The Field Museum of Natural History in Chicago holds a massive pinned insect collection of roughly 4.5 million specimens, dating back at least a century and contributed by entomologists and private… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2014/bug-data-is-big-data/";
          
        },
      },{id: "post-improved-cetus-development-system-enables-new-hpc-use-cases",
        
          title: "Improved Cetus development system enables new HPC use cases",
        
        description: "Mira’s testing and development system, a Blue Gene/Q called Cetus, has grown to 4 racks to allow users to debug their project code at an even larger scale before moving to Mira. This upgrade will support new types of HPC… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2014/new-and-improved-cetus-enables-new-hpc-use-cases/";
          
        },
      },{id: "post-ieee-vis-2015-we-have-a-venue",
        
          title: "IEEE VIS 2015 — We have a venue!",
        
        description: "In 2015, IEEE VIS will be held in Chicago for the first time ever. One of my first duties as general chair for VIS 2015 was to help secure the venue — and I’m delighted to announce that we now… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2014/ieee-vis-2015-we-have-a-venue-2/";
          
        },
      },{id: "post-summer-start-to-new-simulation-science-projects",
        
          title: "Summer start to new simulation science projects",
        
        description: "Each year, the DOE’s Advanced Scientific Computing Research program, or ASCR, dedicates roughly 30% of the computing resources at its three supercomputing facilities to projects pursuing DOE mission research. The yearlong ASCR Leadership Computing Challenge (ALCC) awards, which begin July… Read more",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2014/summer-start-to-new-simulation-science-projects/";
          
        },
      },{id: "post-ying-li-alcf-s-first-margaret-butler-postdoctoral-fellow",
        
          title: "Ying Li, ALCF’s first Margaret Butler Postdoctoral Fellow",
        
        description: "University of Southern California doctoral student Ying Li will join ALCF this fall as the 2014 Margaret Butler Postdoctoral Fellow. Li is the first recipient of the ALCF fellowship that was announced during the spring 2013 Celebration of Thirty Years… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2014/ying-li-alcfs-first-margaret-butler-postdoctoral-fellow/";
          
        },
      },{id: "post-how-to-write-a-successful-incite-proposal",
        
          title: "How to write a successful INCITE proposal",
        
        description: "On April 22 and May 15, the INCITE program will host short webinars for anyone who’s interested in applying for 2015 INCITE time on Titan, the 27-petaflops Cray XK7 at Oak Ridge Leadership Computing Facility, or on Mira, the 10-petaflops… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2014/how-to-write-a-successful-incite-proposal/";
          
        },
      },{id: "post-mira-provides-new-insight-into-subatomic-particles",
        
          title: "Mira provides new insight into subatomic particles",
        
        description: "A team of scientists has, for the first time, calculated several fundamental properties of the carbon-12 nucleus using one of the world’s fastest supercomputers, setting the stage for more reliable neutrino detector calibrations and better supernovae explosion simulations. The work,… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2014/mira-provides-new-insight-into-subatomic-particles/";
          
        },
      },{id: "post-a-unique-postdoc-opportunity-in-hpc",
        
          title: "A unique postdoc opportunity in HPC",
        
        description: "February 28 is the deadline to apply for the ALCF’s new computational science postdoctoral fellowship position, named in honor of the late Argonne mathematician and computer science pioneer Margaret Butler. From very early on, Margaret viewed computers as a technology… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2014/a-unique-postdoc-opportunity-in-hpc/";
          
        },
      },{id: "post-new-year-new-incite-and-new-insight",
        
          title: "New Year, New INCITE, and New Insight",
        
        description: "For most of us, New Year’s Day marks the start of new opportunities and renewed potential. Fittingly, January 1 also begins a new cycle of INCITE projects, and 2014 is the year that will see the highest number of awards… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2014/new-year-new-incite-and-new-insight/";
          
        },
      },{id: "post-beyond-the-standard-model",
        
          title: "Beyond the Standard Model",
        
        description: "The discovery last year at CERN of the Higgs boson — a particle that may well be responsible for all the mass in the universe — was momentous to physicists everywhere. The revelation of Higgs is critical to validating a… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2013/beyond-the-standard-model/";
          
        },
      },{id: "post-strong-alcf-showing-at-sc13",
        
          title: "Strong ALCF showing at SC13",
        
        description: "The highly competitive technical program of the annual Supercomputing conference shows broad participation from ALCF researchers this year. Several papers coauthored by ALCF researchers were accepted — one of which is also a finalist for the ACM Gordon Bell Prize… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2013/strong-alcf-showing-at-sc13/";
          
        },
      },{id: "post-secrets-of-the-universe-coming-to-an-imax-screen-near-you-in-2016",
        
          title: "Secrets of the Universe — Coming to an IMAX screen near you in...",
        
        description: "I’m thrilled to be part of a new NSF-funded IMAX and digital 3D documentary film project that will introduce audiences to the major scientific instruments being used to explore the origins of the universe. Chief among these are the Large… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2013/secrets-of-the-universe-coming-to-an-imax-screen-near-you-in-2016/";
          
        },
      },{id: "post-accelerating-the-discovery-of-alternative-fuel-sources",
        
          title: "Accelerating the discovery of alternative fuel sources",
        
        description: "In many ways, biofuel research is like modern day alchemy. The transmutation of biomass materials — which includes anything from kitchen and latrine waste to stalky, non-edible plants — into a sustainable and renewable energy source involves catalysts and chemical… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2013/accelerating-the-discovery-of-alternative-fuel-sources/";
          
        },
      },{id: "post-the-beginning-of-a-change",
        
          title: "The beginning of a change",
        
        description: "After posting a few months back on the exciting STEAM work at RISD, and the push to integrate art into STEM (science, technology, engineering, and mathematics) curricula, I was eager to attend the “The Art of Science Learning” talk at… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2013/the-beginning-of-a-change/";
          
        },
      },{id: "post-spotlight-on-leadership-class-computing",
        
          title: "Spotlight on leadership-class computing",
        
        description: "I’m pleased to announce that Jim Hack and I will be co-editing a special issue of Computing in Science &amp; Engineering magazine on the topic of leadership computing, to be published in fall 2014. The goal of this issue is… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2013/spotlight-on-leadership-class-computing/";
          
        },
      },{id: "post-thanks-reddit-users",
        
          title: "Thanks, Reddit Users",
        
        description: "I had a great time hosting an “Ask Me Anything” subreddit last Monday. I spent over two hours answering questions posted by Reddit users; mostly about the ALCF, how supercomputing is used in research, and where I think computing is… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2013/thanks-reddit-users/";
          
        },
      },{id: "post-extreme-scale-computing-training-course-class-of-2013",
        
          title: "Extreme-Scale Computing Training Course: Class of 2013!",
        
        description: "Today I met with the first class of young scientists and researchers to participate in the Argonne Training Program on Extreme-Scale Computing. The trainees are now into week two of lectures and hands-on sessions aimed at teaching them how to… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2013/extreme-scale-computing-training-course-class-of-2013/";
          
        },
      },{id: "post-from-lego-bricks-to-c-promoting-computational-thinking-skills-in-u-s-schools",
        
          title: "From Lego bricks to C++: promoting computational thinking skills in U.S. schools",
        
        description: "TEALS (Technology Education And Literacy in Schools) is a nonprofit tech-literacy teaching program that grew out of Microsoft engineer Kevin Wang’s desire to teach computer science in his spare time. Microsoft liked it, funded it, and made Wang its chief… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2013/from-lego-bricks-to-c-promoting-computational-thinking-skills-in-u-s-schools/";
          
        },
      },{id: "post-exploring-energy-themes-artistically",
        
          title: "Exploring energy themes artistically",
        
        description: "This summer Argonne is hosting ART ENERGY FUTURE, a collaborative contemporary art exhibit curated in connection with a 2012 United Nations global awareness campaign about the importance of increasing sustainable access to energy, energy efficiency, and renewable energy. The traveling… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2013/exploring-energy-themes-artistically/";
          
        },
      },{id: "post-expanding-the-community-accelerating-mission-critical-research",
        
          title: "Expanding the community, accelerating mission-critical research",
        
        description: "Summertime, specifically July 1, is when the ASCR Leadership Computing Challenge (ALCC) projects get underway at the Leadership Computing Facilities at Argonne and Oak Ridge, and at the National Energy Research Scientific Computing Center (NERSC). The supercomputing centers will support… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2013/expanding-the-community-accelerating-mission-critical-research/";
          
        },
      },{id: "post-parallel-gpgpu-application-takes-aim-at-tumors",
        
          title: "Parallel GPGPU application takes aim at tumors",
        
        description: "Protons, specifically proton beams, are increasingly being used to treat cancer with more precision. To plan for proton treatment, X-ray computed tomography (X-ray CT) is typically used to produce an image of the tumor site — a process that involves… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2013/parallel-gpgpu-application-takes-aim-at-tumors/";
          
        },
      },{id: "post-cracking-the-source-of-crackle-in-supersonic-jet-noise",
        
          title: "Cracking the source of crackle in supersonic jet noise",
        
        description: "The ASCR Leadership Computing Challenge projects that make up roughly 30% of the time awarded on ALCF supercomputers each year go to support “high-risk, high-payoff” simulations of interest to the DOE. Stanford’s Parviz Moin used his 60 million hour award… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2013/cracking-the-source-of-crackle-in-supersonic-jet-noise/";
          
        },
      },{id: "post-renewed-urgency-in-the-race-to-exascale",
        
          title: "Renewed urgency in the race to exascale",
        
        description: "At a special two-day symposium last month, Argonne invited back many of the visionaries who in some way contributed to the lab’s 30 years in advancing parallel computing and computational science. Most if not all of these individuals have made… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2013/renewed-urgency-in-the-race-to-exascale/";
          
        },
      },{id: "post-critical-thinking-skills-what-designers-have-and-u-s-industry-needs",
        
          title: "Critical thinking skills: what designers have and U.S. industry needs",
        
        description: "From the time I was an undergraduate physics major, I’ve also been interested in the creative activities intrinsic to art and design fields. Critique, conceptualization, and iteration are all useful practices for developing new ways of seeing reality. Good artists… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2013/critical-thinking-skills-what-designers-have-and-u-s-industry-needs/";
          
        },
      },{id: "post-mira-science-run-probes-turbulence-physics",
        
          title: "Mira science run probes turbulence physics",
        
        description: "Earlier this month, University of Texas’s Robert Moser initiated the first full-scale production run on Mira, the ALCF’s new 10-petaflops system. Moser is examining the complex physics of a specific region of wall-bounded turbulence, which is central to understanding the… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2013/mira-science-run-probes-turbulence-physics/";
          
        },
      },{id: "post-march-14-argonne-outloud-public-lecture",
        
          title: "March 14 Argonne OutLoud Public Lecture",
        
        description: "Research teams from around the world are preparing to use Mira, Argonne’s new petaflops supercomputer, to tackle the most challenging problems in science and engineering today. What happens when a star explodes? Can we find alternative fuel sources? How hot… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2013/march-14-argonne-outloud-public-lecture/";
          
        },
      },{id: "post-mira-alcf-s-next-generation-supercomputer",
        
          title: "Mira: ALCF’s next-generation supercomputer",
        
        description: "Mira will provide billions more processor-hours per year to the scientists, engineers, and researchers who use it to run complex simulations of everything from nuclear reactors to blood vessels through allocations awarded through INCITE, ALCC and Director’s Discretionary programs. [Photo… Read more",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2013/mira-alcfs-next-generation-supercomputer/";
          
        },
      },{id: "post-alcf-s-early-science-program-science-from-day-one",
        
          title: "ALCF’s Early Science Program – science from day one",
        
        description: "Over the next two months, ALCF’s Early Science Program projects are expected to use approximately 2 billion core-hours on Mira! These select sixteen projects are based on state-of-the-art petascale parallel applications and span a wide range of scientific fields, numerical… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2013/alcfs-early-science-program-science-from-day-one/";
          
        },
      },{id: "post-blood-clots-are-ready-for-their-close-up",
        
          title: "Blood clots are ready for their close-up",
        
        description: "Leopold Grinberg of Brown University and an international team of researchers have used three of the world’s fastest supercomputers to create a detailed and sophisticated model of clot formation in an aneurism — a bulging of a vessel wall as… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2012/blood-clots-are-ready-for-their-close-up/";
          
        },
      },{id: "post-record-allocation-for-alcf-2-83b-core-hours",
        
          title: "Record allocation for ALCF – 2.83B core-hours",
        
        description: "The DOE’s Leadership Computing Facilities at Argonne and Oak Ridge national laboratories have awarded a combined 4.7 billion supercomputing core hours to 61 science and engineering projects through its 2013 Innovative and Novel Computational Impact on Theory and Experiment program.… Read more ›",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2012/record-allocation-for-alcf-2-83b-core-hours/";
          
        },
      },{id: "news-part-of-steam-talk-series-on-wnij",
          title: 'Part of STEAM talk series on WNIJ.',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2022_02_11-SoundScience/";
            },},{id: "news-attends-nsf-funded-sage-all-hands-meeting",
          title: 'Attends NSF funded Sage All-hands Meeting.',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2022_05_24-SageAllHands/";
            },},{id: "news-joined-the-department-of-computer-science-and-the-electronic-visualization-laboratory-at-the-university-of-illinois-chicago",
          title: 'Joined the Department of Computer Science and the Electronic Visualization Laboratory at the...',
          description: "",
          section: "News",},{id: "news-awarded-new-nsf-grant-to-develop-courselets-for-data-systems",
          title: 'Awarded new NSF grant to develop courselets for data systems.',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2022_08_25-FOUNT/";
            },},{id: "news-received-the-2022-argonne-board-of-governors-pinnacle-of-education-award",
          title: 'Received the 2022 Argonne Board of Governors’ Pinnacle of Education Award.',
          description: "",
          section: "News",},{id: "news-part-of-the-team-that-won-the-2022-gordon-bell-special-prize-at-sc22-in-dallas-tx-for-genslms-genome-scale-language-models-that-learn-the-evolutionary-patterns-of-sars-cov-2-to-track-emerging-virus-variants",
          title: 'Part of the team that won the 2022 Gordon Bell Special Prize at...',
          description: "",
          section: "News",},{id: "news-taught-a-new-course-introduction-to-high-performance-computing-cs494-at-uic-in-spring-2023",
          title: 'Taught a new course, Introduction to High Performance Computing (CS494), at UIC in...',
          description: "",
          section: "News",},{id: "news-welcome-to-hal-brynteson-a-recent-northern-illinois-university-graduate-and-long-time-research-assistant-in-the-ddilab-who-joins-uic-as-an-ms-student-and-research-assistant-at-the-electronic-visualization-laboratory",
          title: 'Welcome to Hal Brynteson, a recent Northern Illinois University graduate and long-time research...',
          description: "",
          section: "News",},{id: "news-member-of-team-awarded-2-6m-grant-from-the-u-s-department-of-energy",
          title: 'Member of team awarded $2.6M grant from the U.S. Department of Energy.',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2023_01_15-c2thep2/";
            },},{id: "news-chicago-magazine-featured-aurora-argonne-s-next-supercomputer-in-the-computer-that-will-change-everything",
          title: 'Chicago Magazine featured Aurora, Argonne’s next supercomputer, in The Computer That Will Change...',
          description: "",
          section: "News",},{id: "news-our-ieee-computing-in-science-and-engineering-article-hands-on-computer-science-the-array-of-things-experimental-urban-instrument-by-charlie-catlett-pete-beckman-nicola-ferrier-michael-e-papka-rajesh-sankaran-jeff-solin-valerie-taylor-douglas-pancoast-and-daniel-reed-was-reprinted-in-the-february-issue-of-computing-edge",
          title: 'Our IEEE Computing in Science and Engineering article Hands-On Computer Science: The Array...',
          description: "",
          section: "News",},{id: "news-published-leveraging-national-laboratories-to-increase-black-representation-in-stem-recommendations-within-the-department-of-energy-in-the-international-journal-of-stem-education-with-jarrad-hampton-marcell-tasia-bryson-jeffrey-larson-j-taylor-childers-spencer-pasero-cortez-watkins-thomas-reed-and-dorletta-flucas-payton",
          title: 'Published Leveraging National Laboratories to increase Black representation in STEM: recommendations within the...',
          description: "",
          section: "News",},{id: "news-argonne-s-bright-lights-big-data-how-argonne-is-bringing-supercomputing-and-x-rays-together-for-scientific-breakthroughs-tells-how-the-advanced-photon-source-aps-and-the-argonne-leadership-computing-facility-alcf-are-bringing-experimental-science-and-high-performance-computing-together",
          title: 'Argonne’s Bright lights, big data: how Argonne is bringing supercomputing and X-rays together...',
          description: "",
          section: "News",},{id: "news-our-paper-chemograph-interactive-visual-exploration-of-the-chemical-space-by-bharat-kale-austin-clyde-maoyuan-sun-arvind-ramanathan-rick-stevens-and-michael-e-papka-received-an-honorable-mention-for-best-paper-at-eurovis-2023-in-leipzig-germany",
          title: 'Our paper ChemoGraph: Interactive Visual Exploration of the Chemical Space, by Bharat Kale,...',
          description: "",
          section: "News",},{id: "news-invited-talk-at-10th-greater-chicago-area-system-research-workshop-gcasr-2023",
          title: 'Invited talk at 10th Greater Chicago Area System Research Workshop (GCASR 2023).',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2023_04_24-GCASR/";
            },},{id: "news-our-state-of-the-art-report-the-state-of-the-art-in-visualizing-dynamic-multivariate-networks-by-bharat-kale-maoyuan-sun-and-michael-e-papka-was-accepted-to-eurovis-2023-in-leipzig-germany",
          title: 'Our state-of-the-art report The State of the Art in Visualizing Dynamic Multivariate Networks,...',
          description: "",
          section: "News",},{id: "news-congratulations-to-bharat-kale-northern-illinois-university-s-first-phd-in-computer-science-co-advised-with-maoyuan-sun",
          title: 'Congratulations to Bharat Kale, Northern Illinois University’s first PhD in Computer Science, co-advised...',
          description: "",
          section: "News",},{id: "news-congratulations-to-boyang-li-on-completing-his-phd-in-computer-science-at-illinois-institute-of-technology-co-advised-with-zhiling-lan",
          title: 'Congratulations to Boyang Li on completing his PhD in Computer Science at Illinois...',
          description: "",
          section: "News",},{id: "news-welcome-to-zhiling-lan-and-sidharth-kumar-who-join-the-department-of-computer-science-at-the-university-of-illinois-chicago-and-grow-its-high-performance-computing-group",
          title: 'Welcome to Zhiling Lan and Sidharth Kumar, who join the Department of Computer...',
          description: "",
          section: "News",},{id: "news-awarded-new-nsf-grant-to-design-and-build-a-new-national-scale-testbed-that-supports-computer-scientists-developing-and-exploring-novel-distributed-ai-computing-systems",
          title: 'Awarded new NSF grant to design and build a new national-scale testbed that...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2023_09_12-NAIRR/";
            },},{id: "news-received-the-2023-argonne-board-of-governors-distinguished-performance-award",
          title: 'Received the 2023 Argonne Board of Governors’ Distinguished Performance Award.',
          description: "",
          section: "News",},{id: "news-chicagoland-universities-partner-with-intel-on-oneapi-workshop",
          title: 'Chicagoland universities partner with Intel on OneAPI Workshop.',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2023_10_01-OneAPI/";
            },},{id: "news-part-of-2023-ieee-scivis-contest-winning-team-with-evl-alumnus-and-university-of-st-thomas-students",
          title: 'Part of 2023 IEEE SciVis Contest winning team with EVL alumnus and University...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2023_10_23-VisContest/";
            },},{id: "news-the-university-of-illinois-chicago-is-a-founding-partner-in-the-trillion-parameter-consortium-a-global-consortium-of-scientists-from-federal-laboratories-research-institutes-academia-and-industry-formed-to-address-the-challenges-of-building-large-scale-artificial-intelligence-ai-systems-and-to-advance-trustworthy-and-reliable-ai-for-scientific-discovery",
          title: 'The University of Illinois Chicago is a founding partner in the Trillion Parameter...',
          description: "",
          section: "News",},{id: "news-recorded-aurora-the-top500-a-national-research-infrastructure-and-other-hpc-thoughts-for-the-hpcpodcast-with-rick-stevens",
          title: 'Recorded Aurora, the TOP500, a National Research Infrastructure and Other HPC Thoughts for...',
          description: "",
          section: "News",},{id: "news-part-of-best-paper-at-2023-ieee-acm-international-workshop-on-in-situ-infrastructures-for-enabling-extreme-scale-analysis-and-visualization-winning-team",
          title: 'Part of best paper at 2023 IEEE/ACM International Workshop on In Situ Infrastructures...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2023_11_13-ISAV-Award/";
            },},{id: "news-argonne-s-aurora-supercomputer-debuted-at-2-on-the-top500-list-at-sc23-in-denver-co-reaching-585-petaflops-on-a-run-using-about-half-of-the-system",
          title: 'Argonne’s Aurora supercomputer debuted at #2 on the TOP500 list at SC23 in...',
          description: "",
          section: "News",},{id: "news-part-of-the-team-that-received-an-argonne-commercialization-excellence-award-for-the-swift-collaboration",
          title: 'Part of the team that received an Argonne Commercialization Excellence Award for the...',
          description: "",
          section: "News",},{id: "news-spoke-with-ross-kaminsky-of-koa-radio-colorado-about-aurora-the-department-of-energy-s-newest-supercomputer-at-argonne-national-laboratory-interview",
          title: 'Spoke with Ross Kaminsky of KOA Radio (Colorado) about Aurora, the Department of...',
          description: "",
          section: "News",},{id: "news-argonne-s-theta-supercomputer-is-set-to-retire-and-the-lab-looks-back-at-its-impact-on-science-at-argonne-and-beyond",
          title: 'Argonne’s Theta supercomputer is set to retire, and the lab looks back at...',
          description: "",
          section: "News",},{id: "news-taught-introduction-to-high-performance-computing-cs494-at-uic-in-spring-2024",
          title: 'Taught Introduction to High Performance Computing (CS494) at UIC in Spring 2024.',
          description: "",
          section: "News",},{id: "news-named-a-distinguished-member-of-the-association-for-computing-machinery-this-distinction-underscores-the-value-of-the-enduring-partnerships-and-collaborations-i-ve-been-privileged-to-have-throughout-my-career",
          title: 'Named a Distinguished Member of the Association for Computing Machinery. This distinction underscores...',
          description: "",
          section: "News",},{id: "news-gave-a-three-minute-uic-sparktalk-at-student-center-east-one-of-36-faculty-talks-in-the-afternoon-session-1-000-000-000-000-000-000-quintillion-calculations-catalyzing-change-video",
          title: 'Gave a three-minute UIC SparkTalk at Student Center East, one of 36 faculty...',
          description: "",
          section: "News",},{id: "news-hanging-out-in-australia-with-the-trillion-parameter-consortium-team-learning-about-large-language-models-for-science",
          title: 'Hanging out in Australia with the Trillion Parameter Consortium team learning about Large...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2024_02_19-TPC/";
            },},{id: "news-uic-hosts-the-greater-chicago-area-systems-research-workshop-gcasr-2024-on-may-2-2024-in-the-illinois-rooms-of-student-center-east-the-11th-annual-workshop-brings-together-systems-researchers-from-uic-the-university-of-chicago-northwestern-depaul-illinois-tech-northern-illinois-university-and-argonne",
          title: 'UIC hosts the Greater Chicago Area Systems Research Workshop (GCASR 2024) on May...',
          description: "",
          section: "News",},{id: "news-talked-about-aurora-on-chicago-abc-7-news-with-mark-rivera",
          title: 'Talked about Aurora on Chicago ABC 7 News with Mark Rivera.',
          description: "",
          section: "News",},{id: "news-lisa-dent-invited-me-speak-on-wgn-radio-about-argonne-and-aurora",
          title: 'Lisa Dent invited me speak on WGN Radio about Argonne and Aurora.',
          description: "",
          section: "News",},{id: "news-invited-back-to-give-my-sparktalk-1-000-000-000-000-000-000-possibility-of-a-quintillion-calculations-a-second-time-this-semester",
          title: 'Invited back to give my SparkTalk, 1,000,000,000,000,000,000: Possibility of a Quintillion Calculations, a...',
          description: "",
          section: "News",},{id: "news-the-spear-lab-and-evl-were-well-represented-at-the-gcasr-2024-workshop-a-systematic-approach-to-advance-the-understanding-of-digital-twin-technologies-hal-brynteson-athena-angara-fatima-jassim-victor-mateevitsi-silvio-rizzi-nicola-ferrier-michael-e-papka-digital-twin-for-smart-resource-management-in-hpc-yash-kurkure-michael-e-papka-zhiling-lan-more-for-less-the-integration-of-capability-and-capacity-computing-zhong-zheng-zhiling-lan-michael-e-papka-performance-and-power-evaluation-of-multi-gpu-nccl-communication-with-unified-memory-riccardo-strina-ian-di-dio-lavore-marco-domenico-santambrogio-michael-e-papka-zhiling-lan",
          title: 'The SPEAR lab and EVL were well represented at the GCASR 2024 workshop:...',
          description: "",
          section: "News",},{id: "news-mit-presence-virtual-and-augmented-reality-published-electronic-visualization-laboratory-s-50th-anniversary-retrospective-look-to-the-future-build-on-the-past-by-andrew-e-johnson-luc-renambot-g-elisabeta-marai-daria-tsoupikova-michael-e-papka-lance-long-dana-plepys-jonas-talandis-maxine-d-brown-jason-leigh-daniel-j-sandin-and-thomas-a-defanti-a-look-back-at-five-decades-of-evl-and-where-the-lab-is-headed",
          title: 'MIT PRESENCE: Virtual and Augmented Reality published Electronic Visualization Laboratory’s 50th Anniversary Retrospective...',
          description: "",
          section: "News",},{id: "news-aurora-the-department-of-energy-s-newest-exascale-system-at-the-argonne-leadership-computing-facility-was-named-the-fastest-ai-supercomputer-in-the-world-at-isc-2024-in-hamburg-germany-reaching-10-6-exaflops-on-the-hpl-mxp-benchmark-it-also-broke-the-exascale-barrier-on-the-top500-list-at-1-012-exaflops",
          title: 'Aurora, the Department of Energy’s newest exascale system at the Argonne Leadership Computing...',
          description: "",
          section: "News",},{id: "news-rolling-stones-bassist-darryl-jones-visits-argonne-national-laboratory",
          title: 'Rolling Stones bassist Darryl Jones visits Argonne National Laboratory.',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2024_06_28-DarrylJones/";
            },},{id: "news-featured-speaker-at-tedxchicago-2024-lighting-the-way",
          title: 'Featured speaker at TEDxChicago 2024, Lighting the Way.',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2024_07_23-TEDx/";
            },},{id: "news-seven-new-students-join-the-group",
          title: 'Seven new students join the group.',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2024_07_27-NewStudents/";
            },},{id: "news-appointed-co-chair-of-uic-s-cs-des-program-the-only-computer-science-and-design-bachelor-s-degree-at-a-us-public-university-representing-computer-science-alongside-daria-tsoupikova-for-design",
          title: 'Appointed co-chair of UIC’s CS+DES program, the only Computer Science and Design bachelor’s...',
          description: "",
          section: "News",},{id: "news-speaking-at-niu-s-stem-café-on-october-9-2024-at-fatty-s-pub-and-grille-in-dekalb-il-on-supercomputing-to-change-the-course-of-american-science-about-how-supercomputers-like-aurora-at-argonne-are-changing-the-way-science-is-done",
          title: 'Speaking at NIU’s STEM Café on October 9, 2024, at Fatty’s Pub and...',
          description: "",
          section: "News",},{id: "news-interviewed-by-jack-thomas-for-the-innovation-platform-on-aurora-reaching-exascale-its-hardware-its-role-in-ai-the-early-science-projects-energy-efficiency-and-water-cooling-and-the-road-to-helios-argonne-s-next-system",
          title: 'Interviewed by Jack Thomas for The Innovation Platform on Aurora reaching exascale: its...',
          description: "",
          section: "News",},{id: "news-co-pi-on-new-nsf-project-with-professor-zhiling-lan-titled-oac-core-aimci-ai-guided-resource-management-for-advanced-cyberinfrastructure-focused-on-using-ai-to-manage-the-resources-of-large-computing-facilities",
          title: 'Co-PI on new NSF project with Professor Zhiling Lan titled OAC Core: AIMCI:...',
          description: "",
          section: "News",},{id: "news-delivered-the-keynote-intersection-of-ai-and-hpc-at-the-uic-college-of-engineering-s-ai-ecosystem-symposium",
          title: 'Delivered the keynote Intersection of AI and HPC at the UIC College of...',
          description: "",
          section: "News",},{id: "news-joined-argonne-s-rick-stevens-on-the-hpcpodcast-for-aurora-exascale-update-and-other-hpc-ai-topics",
          title: 'Joined Argonne’s Rick Stevens on the @HPCpodcast for Aurora Exascale Update and Other...',
          description: "",
          section: "News",},{id: "news-named-one-of-the-first-two-warren-s-mcculloch-collegiate-professors-by-the-uic-college-of-engineering-along-with-fellow-computer-science-professor-barbara-di-eugenio-the-professorships-honor-warren-s-mcculloch-who-coauthored-one-of-the-first-models-of-neural-networks-in-1943-while-on-the-faculty-of-the-university-of-illinois-in-chicago",
          title: 'Named one of the first two Warren S. McCulloch Collegiate Professors by the...',
          description: "",
          section: "News",},{id: "news-appointed-the-fifth-director-of-the-electronic-visualization-laboratory-at-the-university-of-illinois-chicago-following-founders-tom-defanti-and-dan-sandin-who-started-the-lab-in-1973",
          title: 'Appointed the fifth director of the Electronic Visualization Laboratory at the University of...',
          description: "",
          section: "News",},{id: "news-delivered-the-keynote-from-data-to-discovery-integration-of-hpc-and-experimental-science-at-the-ieee-chicago-130th-annual-fair-and-expo-held-at-illinois-tech-s-conviser-law-center-in-chicago-il-on-the-role-of-high-performance-computing-in-scientific-breakthroughs-also-joined-the-ai-panel-with-jeremy-riel-uic-and-alvin-chin-discovery-partners-institute-and-ieee-chicago-section-chair-moderated-by-rajarshi-roy-ieee-chicago",
          title: 'Delivered the keynote From Data to Discovery: Integration of HPC and Experimental Science...',
          description: "",
          section: "News",},{id: "news-students-athena-angara-hal-brynteson-fatima-jassim-and-hemalatha-ningappa-kondakundi-presented-our-digital-twin-work-on-an-nvidia-omniverse-livestream",
          title: 'Students Athena Angara, Hal Brynteson, Fatima Jassim, and Hemalatha Ningappa Kondakundi presented our...',
          description: "",
          section: "News",},{id: "news-gave-the-ideas-talk-environmental-impact-of-large-language-models-at-the-las-faculty-research-symposium-ai-impact-at-student-center-east-a-day-long-forum-convened-by-the-department-of-communication-on-the-benefits-and-challenges-of-ai-and-how-it-can-serve-the-common-good",
          title: 'Gave the Ideas Talk Environmental Impact of Large Language Models at the LAS...',
          description: "",
          section: "News",},{id: "news-undergraduate-students-abdullah-ali-ricky-massa-and-aaqel-shaik-showcased-two-apple-vision-pro-applications-at-the-las-faculty-research-symposium-ai-impact",
          title: 'Undergraduate students Abdullah Ali, Ricky Massa, and Aaqel Shaik showcased two Apple Vision...',
          description: "",
          section: "News",},{id: "news-received-the-2024-distinguished-alumni-award-from-northern-illinois-university-s-college-of-liberal-arts-and-sciences-as-a-1990-physics-graduate-one-of-10-alumni-faculty-and-staff-honored-at-the-october-25-ceremony-at-the-barsema-alumni-and-visitors-center-in-dekalb-il",
          title: 'Received the 2024 Distinguished Alumni Award from Northern Illinois University’s College of Liberal...',
          description: "",
          section: "News",},{id: "news-interviewed-by-mike-lowe-for-a-wgn-story-on-aurora-and-the-advanced-photon-source-aps-at-argonne-national-laboratory",
          title: 'Interviewed by Mike Lowe for a WGN story on Aurora and the Advanced...',
          description: "",
          section: "News",},{id: "news-our-paper-bridging-gaps-in-simulation-analysis-through-a-general-purpose-bidirectional-steering-interface-with-ascent-received-the-best-paper-award-at-the-2024-ieee-acm-international-workshop-on-in-situ-infrastructures-for-enabling-extreme-scale-analysis-and-visualization-isav-congratulations-to-andres-sewell-dimitrios-k-fytanidis-victor-a-mateevitsi-cyrus-harrison-nicole-marsaglia-thomas-marrinan-silvio-rizzi-joseph-a-insley-michael-e-papka-and-steve-petruzza",
          title: 'Our paper Bridging Gaps in Simulation Analysis through a General Purpose, Bidirectional Steering...',
          description: "",
          section: "News",},{id: "news-teaching-introduction-to-high-performance-computing-cs455-and-with-daria-tsoupikova-creative-coding-cs427-in-spring-2025",
          title: 'Teaching Introduction to High Performance Computing (CS455) and, with Daria Tsoupikova, Creative Coding...',
          description: "",
          section: "News",},{id: "news-received-the-ieee-chicago-section-distinguished-senior-research-and-development-award",
          title: 'Received the IEEE Chicago Section Distinguished Senior Research and Development Award.',
          description: "",
          section: "News",},{id: "news-the-department-of-energy-s-aurora-supercomputer-went-into-production-at-the-argonne-leadership-computing-facility-opening-it-to-researchers",
          title: 'The Department of Energy’s Aurora supercomputer went into production at the Argonne Leadership...',
          description: "",
          section: "News",},{id: "news-the-university-of-chicago-highlights-the-power-of-the-aurora-supercomputer-as-argonne-opens-it-to-researchers-worldwide-with-more-than-70-science-and-engineering-projects-already-running-on-its-63-744-gpus",
          title: 'The University of Chicago highlights the power of the Aurora supercomputer as Argonne...',
          description: "",
          section: "News",},{id: "news-named-an-argonne-distinguished-fellow-a-recognition-given-to-laboratory-researchers-for-sustained-scientific-excellence-and-leadership",
          title: 'Named an Argonne Distinguished Fellow, a recognition given to laboratory researchers for sustained...',
          description: "",
          section: "News",},{id: "news-part-of-the-newly-funded-nsf-project-sage-grande-an-open-super-intelligence-testbed-for-edge-computing-and-intelligent-sensing-the-initiative-aims-to-advance-ai-research-by-developing-a-national-scale-testbed-that-integrates-edge-computing-with-intelligent-sensing-technologies-facilitating-real-time-data-analysis-and-decision-making-in-diverse-environments",
          title: 'Part of the newly funded NSF project, Sage Grande: An Open Super Intelligence...',
          description: "",
          section: "News",},{id: "news-co-pi-on-new-nsf-project-with-professor-zhiling-lan-titled-shf-small-beyond-performance-energy-conscious-high-performance-computing-focused-on-running-hybrid-workloads-energy-efficiently-on-heterogeneous-hpc-systems",
          title: 'Co-PI on new NSF project with Professor Zhiling Lan titled SHF:Small: Beyond Performance:...',
          description: "",
          section: "News",},{id: "news-keynote-rethinking-specialization-and-thinking-about-the-evolution-of-hpc-facilities-at-flexscience25",
          title: 'Keynote, Rethinking Specialization and Thinking about the Evolution of HPC Facilities, at FlexScience25....',
          description: "",
          section: "News",},{id: "news-part-of-the-team-recognized-with-the-best-visualization-award-at-the-2025-pearc-conference-for-the-paper-real-time-scientific-visualization-and-interactive-steering-for-high-performance-computing-simulations-held-in-columbus-oh-congratulations-to-thomas-marrinan-andres-sewell-victor-a-mateevitsi-steve-petruzza-jifu-tan-and-dimitrios-k-fytanidis",
          title: 'Part of the team recognized with the Best Visualization Award at the 2025...',
          description: "",
          section: "News",},{id: "news-participated-in-the-monterey-data-conference-panel-future-hpc-systems-and-challenges-in-the-changing-landscape-with-jim-lujan-lanl-hai-ah-nam-lbnl-nersc-and-matt-sieger-ornl",
          title: 'Participated in the Monterey Data Conference panel Future HPC Systems and Challenges in...',
          description: "",
          section: "News",},{id: "news-participated-in-the-escience-2025-panel-future-of-ai-in-escience-with-daniel-s-katz-ncsa-and-university-of-illinois-urbana-champaign-carl-kesselman-university-of-southern-california-tanu-malik-university-of-missouri-and-kyle-chard-moderator-university-of-chicago-and-argonne-national-laboratory",
          title: 'Participated in the eScience 2025 panel Future of AI in eScience with Daniel...',
          description: "",
          section: "News",},{id: "news-uic-students-highlight-research-at-escience-2025",
          title: 'UIC Students Highlight Research at eScience 2025',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2025_09_18-eSciencePosters/";
            },},{id: "news-our-paper-intuitive-computational-steering-using-ascent-and-trame-thomas-marrinan-andres-sewell-victor-mateevitsi-steve-petruzza-jifu-tan-dimitrios-fytanidis-and-michael-e-papka-was-selected-as-a-best-paper-finalist-at-escience-2025",
          title: 'Our paper Intuitive Computational Steering Using Ascent and Trame (Thomas Marrinan, Andres Sewell,...',
          description: "",
          section: "News",},{id: "news-congratulations-to-my-phd-student-carla-floricel-on-successfully-defending-her-dissertation-patient-cohort-visual-analytics-for-post-treatment-care",
          title: 'Congratulations to my PhD student Carla Floricel on successfully defending her dissertation, Patient...',
          description: "",
          section: "News",},{id: "news-invited-talk-a-director-s-perspective-on-digital-twin-use-at-leadership-facilities-at-the-3rd-digital-twins-workshop-for-high-performance-computing",
          title: 'Invited talk, A Director’s Perspective on Digital Twin Use at Leadership Facilities, at...',
          description: "",
          section: "News",},{id: "news-argonne-pi-for-the-american-science-cloud-bringing-4m-in-new-funding-to-argonne-as-part-of-the-multilab-effort-led-by-oak-ridge-national-laboratory-the-american-science-cloud-is-a-multilaboratory-effort-to-host-and-distribute-ai-models-and-scientific-data-across-doe-s-national-labs-industry-partners-and-the-research-community-in-support-of-the-genesis-mission",
          title: 'Argonne PI for the American Science Cloud, bringing $4M in new funding to...',
          description: "",
          section: "News",},{id: "news-congratulations-to-kunting-qi-on-best-paper-award-at-ieee-hipc-2025",
          title: 'Congratulations to Kunting Qi on Best Paper Award at IEEE HiPC 2025',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2025_12_17-HiPC-BestPaper/";
            },},{id: "news-delivered-the-keynote-from-array-of-things-to-sage-grande-a-decade-of-intelligent-edge-computing-for-science-at-cities-in-motion-transportation-data-innovation-challenge-a-joint-uic-and-university-of-toronto-workshop",
          title: 'Delivered the keynote From Array of Things to Sage Grande: A Decade of...',
          description: "",
          section: "News",},{id: "news-uic-students-highlight-research-at-gcasr-2026",
          title: 'UIC Students Highlight Research at GCASR 2026',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026_05_07-GCASR_Posters/";
            },},{id: "news-nextgov-covered-argonne-s-launch-of-an-ai-research-service-backed-by-high-performance-computing",
          title: 'Nextgov covered Argonne’s launch of an AI research service backed by high performance...',
          description: "",
          section: "News",},{id: "news-uic-students-present-research-at-jsspp-2026",
          title: 'UIC Students Present Research at JSSPP 2026',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026_05_26-JSSPP/";
            },},{id: "news-presented-from-batch-to-service-at-the-tpc26-bof-ai-frameworks-for-multimodal-data-access-and-use-organized-by-manish-parashar-and-ilkay-altintas",
          title: 'Presented From Batch to Service at the TPC26 BoF AI Frameworks for Multimodal...',
          description: "",
          section: "News",},{id: "news-served-as-a-panelist-on-future-of-hpc-systems-and-infrastructure-at-the-bill-gropp-workshop-chaired-by-daniel-s-katz-alongside-larry-kaplan-bill-kramer-and-irene-qualters",
          title: 'Served as a panelist on Future of HPC Systems and Infrastructure at the...',
          description: "",
          section: "News",},{id: "news-at-hpdc-2026-gave-a-kizashi-talk-the-next-user-never-sleeps-chaired-by-devesh-tiwari-chaired-the-scientific-applications-at-scale-session-and-was-a-panelist-on-barney-maccabe-s-panel-data-centers-information-misinformation-and-the-future-of-large-scale-computing",
          title: 'At HPDC 2026: gave a Kizashi Talk, The Next User Never Sleeps (chaired...',
          description: "",
          section: "News",},{id: "news-participated-in-the-2026-sage-summer-hackathon-at-uic-s-electronic-visualization-laboratory-july-19-28-including-the-hack-a-thon-pi-meeting-and-advisory-meeting",
          title: 'Participated in the 2026 Sage Summer Hackathon at UIC’s Electronic Visualization Laboratory, July...',
          description: "",
          section: "News",},{id: "news-gave-the-alcf-facility-update-current-and-future-hpc-systems-argonne-leadership-computing-facility-in-the-genesis-infrastructure-current-and-future-hpc-systems-plenary-at-the-2026-doe-ascr-computer-science-pi-meeting-in-rockville-md-alongside-facility-updates-from-nersc-olcf-esnet-and-hpdf",
          title: 'Gave the ALCF facility update, Current and Future HPC Systems: Argonne Leadership Computing...',
          description: "",
          section: "News",},{id: "news-teaching-edge-computing-systems-cs494-for-the-second-time-starting-fall-2026-a-repeat-of-the-spring-2026-offering-with-a-number-of-improvements",
          title: 'Teaching Edge Computing Systems (CS494) for the second time, starting Fall 2026, a...',
          description: "",
          section: "News",},{id: "news-talk-computing-at-argonne-national-laboratory-past-present-and-future-at-the-92nd-hpc-user-forum-hosted-at-argonne-national-laboratory-in-lemont-il",
          title: 'Talk, Computing at Argonne National Laboratory: Past, Present, and Future, at the 92nd...',
          description: "",
          section: "News",},{id: "news-led-the-argonne-outloud-discussion-the-next-frontier-how-ai-is-reshaping-discovery-at-argonne-with-ilke-arslan-katrin-heitmann-and-ravi-madduri-on-how-artificial-intelligence-is-changing-scientific-discovery-at-argonne",
          title: 'Led the Argonne OutLoud discussion The Next Frontier: How AI Is Reshaping Discovery...',
          description: "",
          section: "News",},{id: "news-uic-students-present-research-at-ieee-cluster-2026",
          title: 'UIC Students Present Research at IEEE CLUSTER 2026',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026_09_22-CLUSTER/";
            },},{id: "news-keynote-fifty-years-at-the-electronic-visualization-laboratory-at-nasa-s-2026-earth-science-technology-interchange-meeting-estim2026-in-chicago-il-reflecting-on-five-decades-of-visualization-virtual-reality-advanced-computing-and-interdisciplinary-research-at-uic-s-electronic-visualization-laboratory",
          title: 'Keynote, Fifty Years at the Electronic Visualization Laboratory, at NASA’s 2026 Earth Science...',
          description: "",
          section: "News",},{id: "news-the-electronic-visualization-laboratory-has-a-new-website-at-evl-uic-edu-with-a-refreshed-home-for-lab-news-and-events-take-a-look-and-follow-along-with-what-s-happening-at-evl",
          title: 'The Electronic Visualization Laboratory has a new website at evl.uic.edu, with a refreshed...',
          description: "",
          section: "News",},{id: "news-moderating-the-panel-science-domains-and-trustworthy-autonomy-at-the-nsdf-summit-on-federated-autonomous-science-held-at-the-discovery-partners-institute-in-chicago-il-with-david-hart-internet2-orly-alter-university-of-utah-timo-bremer-lawrence-livermore-national-laboratory-anita-nikolich-university-of-illinois-urbana-champaign-ziyue-xu-nvidia-rudolph-pienaar-boston-children-s-hospital-and-harvard-medical-school-and-mike-kirby-university-of-utah",
          title: 'Moderating the panel Science Domains and Trustworthy Autonomy at the NSDF Summit on...',
          description: "",
          section: "News",},{id: "news-gave-a-nasa-tuesday-tip-talk-from-array-of-things-to-sage-a-decade-of-edge-computing-on-city-light-poles-mountaintops-and-ecological-field-sites-on-ten-years-of-putting-ai-enabled-sensors-in-the-field-from-chicago-s-array-of-things-to-the-sage-cyberinfrastructure",
          title: 'Gave a NASA Tuesday Tip Talk, From Array of Things to Sage: A...',
          description: "",
          section: "News",},{id: "news-sc26-comes-to-chicago-26-contributions-from-the-evl-hpc-group-and-uic",
          title: 'SC26 Comes to Chicago: 26 Contributions from the EVL/HPC Group and UIC',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026_11_15-SC26/";
            },},{id: "news-spoke-at-chicago-acm-on-the-supercomputer-in-my-backyard-has-agents-at-uic-s-computer-design-research-and-learning-center-revisiting-my-2012-chicago-acm-talk-the-talk-traced-alcf-s-path-from-intrepid-and-mira-through-aurora-toward-helios-as-leadership-class-systems-couple-to-experiments-like-the-advanced-photon-source-in-real-time-and-ai-agents-begin-to-plan-launch-and-analyze-work-alongside-scientists",
          title: 'Spoke at Chicago ACM on The Supercomputer in My Backyard Has Agents at...',
          description: "",
          section: "News",},{id: "news-teaching-introduction-to-high-performance-computing-cs455-again-starting-spring-2027",
          title: 'Teaching Introduction to High Performance Computing (CS455) again, starting Spring 2027.',
          description: "",
          section: "News",},{id: "projects-advanced-computing-and-scientific-discovery",
          title: 'Advanced Computing and Scientific Discovery',
          description: "Advanced computing research supporting scientific discovery, spanning high-performance computing systems, AI and large-scale data analysis, scientific visualization, immersive computing, and emerging computing architectures.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/advrend/";
            },},{id: "projects-aimci-ai-guided-resource-management-for-advanced-cyberinfrastructure",
          title: 'AIMCI: AI-Guided Resource Management for Advanced Cyberinfrastructure',
          description: "Applies predictive AI models, reinforcement learning, and human-in-the-loop simulation to coordinate a facility&#39;s heterogeneous computing resources as a unified pool for a broad spectrum of applications.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/aimci/";
            },},{id: "projects-array-of-things",
          title: 'Array of Things',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/aot/";
            },},{id: "projects-c2thep2",
          title: 'c2thep2',
          description: "A education focused program to train physics and computer science students in the computational tools necessary to advance the particle physics field.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/c2thep2/";
            },},{id: "projects-connectomics",
          title: 'Connectomics',
          description: "Uses AI and leadership-class computing to trace neurons through very large microscopy datasets, with synthetic ground truth and workload-aware scheduling to make brain mapping practical at scale.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/connectomics/";
            },},{id: "projects-daimsl",
          title: 'daimsl',
          description: "Digital twins and AI-enabled  &amp; IMmmersive Environments for Automated Scientific Laboratories",
          section: "Projects",handler: () => {
              window.location.href = "/projects/daimsl/";
            },},{id: "projects-ecohpc-energy-conscious-high-performance-computing",
          title: 'EcoHPC: Energy-Conscious High Performance Computing',
          description: "Treats power as a schedulable resource on heterogeneous HPC systems, developing recommendation-driven scheduling, multi-objective optimization, and adaptive runtimes to cut wasted energy without sacrificing performance.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/ecohpc/";
            },},{id: "projects-fount",
          title: 'FOUNT',
          description: "Provides hands-on educational modules in data systems, enhancing data proficiency across students and professionals through practical exercises and cloud integration, aiming to bolster innovation leadership.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/fount/";
            },},{id: "projects-sage-grande",
          title: 'Sage Grande',
          description: "An open artificial intelligence testbed integrating edge computing and intelligent sensing to advance AI-enabled scientific research and broaden participation in AI discovery.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/grande/";
            },},{id: "projects-image-insight-intervention-ai-for-medical-imaging",
          title: 'Image, Insight, Intervention: AI for Medical Imaging',
          description: "Develops AI, computing, and visualization methods that carry medical imaging from the data that is collected, to an understanding of what it shows, to better-informed care.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/i3/";
            },},{id: "projects-digital-twin",
          title: 'digital twin',
          description: "Utilizing tele-robotic and eventually tele-autonomous operations with digital twins, to enhance virtual interaction and control.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/isotope/";
            },},{id: "projects-nairr-software-workshop",
          title: 'NAIRR Software Workshop',
          description: "A national workshop convening academia, industry, and government to define the software infrastructure needed for an accessible, trustworthy national AI research resource.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/nairr-workshop/";
            },},{id: "projects-sage-ndc-c",
          title: 'Sage NDC-C',
          description: "This project creates a national-scale testbed for artificial intelligence research, connecting AI-enabled devices and environmental sensors across the U.S. to study Earth&#39;s climate and biosphere while training a diverse AI-skilled scientific workforce.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/nairr/";
            },},{id: "projects-sage",
          title: 'Sage',
          description: "Sage is reusable cyberinfrastructure providing climate, traffic, and ecosystem scientists new data for building models to study coupled systems. The software and hardware components developed in Sage will be open-source and provide an open architecture to enable scientists from a range of fields to build their own intelligent sensor networks.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/sage/";
            },},{id: "projects-seer",
          title: 'SEEr',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/seer/";
            },},{id: "projects-self-driving-labs",
          title: 'Self-Driving Labs',
          description: "Studies the computer science of self-driving laboratories, including workflow, scheduling, resource constraints, and how people interact with and visualize the lab environment.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/selfdriving/";
            },},{id: "teachings-cs-340-data-structures-and-algorithm-analysis-niu",
          title: 'CS 340: Data Structures and Algorithm Analysis [NIU]',
          description: "Application of analysis and design techniques to non-numeric algorithms on data structures. Utilization of algorithmic analysis and design criteria in the selection of methods for data manipulation.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/cs340-data-structures/";
            },},{id: "teachings-cs-427-creative-coding",
          title: 'CS 427: Creative Coding',
          description: "Advanced topics in interactive media and virtual reality (VR) through the lens of creative coding. Students design and develop interactive VR projects using the Unity game engine, exploring the intersection of art, design, and computation.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/cs427-creative-coding/";
            },},{id: "teachings-cs-455-introduction-to-high-performance-computing",
          title: 'CS 455: Introduction to High Performance Computing',
          description: "Introduction to high performance computing covering fundamental HPC architecture concepts, parallel computing systems software techniques, and hands-on experience with supercomputers.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/cs455-hpc/";
            },},{id: "teachings-cs-494-edge-computing-systems",
          title: 'CS 494: Edge Computing Systems',
          description: "Edge computing brings computation out of the cloud and onto small, distributed devices physically located where data is generated. Students will design and implement complete edge pipelines that integrate embedded processors, sensors, communication protocols, and on-device machine learning.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/cs494-edge-computing/";
            },},{id: "teachings-cs-559-introduction-to-virtual-reality-niu",
          title: 'CS 559: Introduction to Virtual Reality [NIU]',
          description: "Introduction to Virtual and Augmented Reality covering immersion, presence, technology, perception, and health effects. Students work on content creation, interaction, and iterative design projects.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/cs559-virtual-reality/";
            },},{id: "teachings-cs-600-big-ideas-in-computer-science-niu",
          title: 'CS 600: Big Ideas in Computer Science [NIU]',
          description: "Lectures and discussions of current research and technical developments in computer science for beginning graduate research students. Topics emphasize open problems and recent scientific advances.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/cs600-big-ideas/";
            },},{id: "teachings-cs-490-627-data-visualization-niu",
          title: 'CS 490, 627: Data Visualization [NIU]',
          description: "Introduction to data visualization with a focus on computer-based design approaches and techniques for manipulating and visualizing data from scientific, social science, financial, and medical domains.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/cs627-data-visualization/";
            },},{id: "teachings-cs-628-information-visualization-niu",
          title: 'CS 628: Information Visualization [NIU]',
          description: "Advanced theory and methods for manipulating and visualizing data of non-physical systems, focusing on transformation of multiple data sources and the latest information visualization techniques.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/cs628-information-visualization/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%70%61%70%6B%61@%75%69%63.%65%64%75", "_blank");
        },
      },{
        id: 'social-github_repo',
        title: 'Github_repo',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/mpapka", "_blank");
        },
      },{
        id: 'social-scholar_profile',
        title: 'Scholar_profile',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=pQwfBFwAAAAJ", "_blank");
        },
      },{
        id: 'social-linkedin_profile',
        title: 'Linkedin_profile',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/michaelpapka", "_blank");
        },
      },{
        id: 'social-orcid_profile',
        title: 'Orcid_profile',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0002-6418-5767", "_blank");
        },
      },{
        id: 'social-researchgate_profile',
        title: 'Researchgate_profile',
        section: 'Socials',
        handler: () => {
          window.open("https://www.researchgate.net/profile/Michael-Papka/", "_blank");
        },
      },{
        id: 'social-spotify_profile',
        title: 'Spotify_profile',
        section: 'Socials',
        handler: () => {
          window.open("https://open.spotify.com/user/mrpizza1967", "_blank");
        },
      },];
