import type { WorkLogEntry } from '../types/journal'

/**
 * Work log entries are grouped by project so each project can be updated
 * independently. The combined export at the bottom keeps compatibility with
 * components that display all projects in one journal.
 */

export const portfolioWorkLogEntries: WorkLogEntry[] = [
  {
    id: 'portfolio-design-direction',
    date: '2026-10-09',
    title: 'Improving the portfolio design style',
    summary:
      'Reviewed the portfolio design and moved toward a darker editorial style inspired by carefully designed developer portfolios instead of a usual list of frontend cards.',
    project: 'Portfolio Workspace',
    relatedSprint: 'portfolio-workspace-sprint-01',
    tasks: [
      'Reviewed the design style of the existing portfolio.',
      'Explored references from the Awwwards portfolio gallery.',
      'Defined a simpler colour palette and clearer text sizes.',
      'Looked at how to present technical projects without making the site feel like a generic template.',
    ],
    problemsSolved: [
      'Found that the portfolio needed a stronger unique look and more attention on the projects themselves.',
    ],
    technologies: ['Vue 3', 'TypeScript', 'Tailwind CSS'],
    context:
      'The portfolio was planned to showcase my software engineering experience, but a purely frontend-focused display risked making it look like a design exercise instead of a portfolio of software projects.',
    goal: 'Make a design style that feels more personal, professional, and suitable for a software engineering portfolio.',
    approach:
      'I explored portfolio references and focused on the overall layout, text style, spacing, and contrast instead of adding more decorative effects. The direction was a dark editorial screen with simple accent colours and a clear order.',
    implementation:
      'The design direction was changed into guidance for the existing Vue application. The focus was on keeping the existing technical architecture while improving the display and making the projects and development activity easier to notice.',
    challenges: [
      'The portfolio needed to look unique without distracting visitors from the software projects.',
      'The design had to support project metadata, longer journal articles, and repository information as well as the homepage.',
    ],
    decisions: [
      'Keep the existing Vue and TypeScript architecture instead of rebuilding the site around a different framework.',
      'Use the Awwwards portfolio gallery as inspiration instead of copying a particular design.',
      'Focus on text style, layout, and order of information over excessive animation or decorative effects.',
    ],
    result: 'A clearer design style was created for the portfolio and its future journal and project showcases.',
    learned:
      'A software portfolio needs to show both careful design and engineering substance. The design should make it easier to explore the work, not compete with it.',
    reflection:
      'The design should continue to be tested against real content. Empty states and short placeholder descriptions can make an otherwise finished layout feel unfinished.',
    nextSteps: [
      'Apply the design style consistently across the project and journal pages.',
      'Replace sample content with correct project descriptions and development notes.',
      'Test the design with longer articles and images.',
    ],
  },
  {
    id: 'portfolio-journal-architecture',
    date: '2026-10-12',
    title: 'Structuring the building journal',
    summary:
      'Designed a shared TypeScript content structure for current projects, daily building entries, and sprint reviews, keeping the content separate from its Vue display.',
    project: 'Portfolio Workspace',
    relatedSprint: 'portfolio-workspace-sprint-01',
    tasks: [
      'Separated current project information, work log entries, and sprint articles into distinct data lists.',
      'Reviewed the TypeScript screens used by the journal.',
      'Looked at how entries could reference related projects and sprints.',
      'Planned a structure for documenting context, building, challenges, decisions, and reflection.',
    ],
    problemsSolved: [
      'Created a repeatable way to add journal content without rewriting page components for every new entry.',
    ],
    technologies: ['Vue 3', 'TypeScript', 'Vite'],
    context:
      'The portfolio needed to become more than a list of finished projects. I also wanted it to document the design and building steps throughout the semester.',
    goal: 'Make a content structure that would remain easy to handle as the number of work log entries and sprint articles increased.',
    approach:
      'I kept the content in shared TypeScript arrays and used shared types to define the expected structure. This keeps the journal data separate from the Vue components that display it.',
    implementation:
      'The journal structure distinguishes current project summaries from dated work log entries and longer sprint reviews. The entry fields support explanations of the context, goals, building, challenges, decisions, results, and next steps.',
    challenges: [
      'Short building updates and full sprint reviews need different levels of detail.',
      'The structure must allow optional sections without rendering empty headings in the user screen.',
    ],
    decisions: [
      'Keep content in TypeScript files because this fits the existing application and makes publishing changes simple.',
      'Separate the data structure from display so the journal can evolve without duplicating content across Vue components.',
    ],
    result:
      'The shared content way provides a foundation for publishing development notes throughout the semester.',
    learned:
      'A similar content structure makes it easier to write useful technical documentation because the important questions are easy to see when making each entry.',
    reflection:
      'The content model should support images and longer explanations, while the pages visitors can see need to remain easy to scan as more entries accumulate.',
    nextSteps: [
      'Add image and caption support to the journal types and display components.',
      'Make work log entries collapsible on sprint pages.',
      'Populate the journal with correct project notes and useful design documentation.',
    ],
  },
  {
    id: 'portfolio-journal-and-integrations',
    date: '2026-10-13',
    title: 'Connecting portfolio content with repository activity',
    summary:
      'Improved the portfolio roadmap to connect project information, development notes, sprint articles, and recent repository activity in one clear experience.',
    project: 'Portfolio Workspace',
    relatedSprint: 'portfolio-workspace-sprint-01',
    tasks: [
      'Reviewed how current projects, work log entries, and sprint articles should relate to each other.',
      'Planned links between journal entries, project showcases, repositories, and commits.',
      'Found the need to remove placeholder entries before publishing the journal.',
      'Looked at how to keep long sprint pages easy to move around as more entries are added.',
    ],
    problemsSolved: [
      'Clarified how visitors should navigate from a project overview to the building steps and helping repository evidence.',
    ],
    technologies: ['Vue 3', 'TypeScript', 'GitHub REST API', 'GitLab API', 'Vite'],
    context:
      'The portfolio combines project descriptions with repository browsing and a building journal. These elements are most useful when they provide different views of the same work instead of acting as disconnected pages.',
    goal: 'Make a clear relationship between what a project is, how it built, and where visitors can check its repository activity.',
    approach:
      'I looked at linking work log entries to projects and sprints, sprint articles to related entries, and commit activity to the useful repository. I also found the need for short previews so the amount of content would not overwhelm visitors.',
    implementation:
      'The existing project and journal data structures provide identifiers and relationship fields that can be used to connect the content. The repository feed remains a separate source of real commit information, while the journal explains the reasoning behind the work.',
    challenges: [
      'repository activity and building documentation serve different purposes and should not be treated as the same.',
      'The journal needs to remain readable even when the semester produces many entries.',
      'The self-hosted GitLab connection may have access or API limits that need to be handled honestly.',
    ],
    decisions: [
      'Keep journal content by hand authored so it can explain decisions and lessons that commit notes cannot capture.',
      'Use links and summaries to connect related content without duplicating complete articles.',
      'Plan for collapsible work log entries to preserve readability as the journal grows.',
    ],
    result:
      'The portfolio roadmap now treats projects, development notes, sprint reviews, and repository activity as helping each other parts of one software engineering portfolio.',
    learned:
      'Commits provide evidence of commit activity, but they rarely explain the original problem, alternatives looked at, or lessons learned. A useful building log needs to capture that missing context.',
    reflection:
      'The next step is to test the experience using real content and repository answers, instead of judging the portfolio only by its appearance with a small amount of sample data.',
    nextSteps: [
      'Finish the collapsible work log display.',
      'Add real screenshots and diagrams to useful entries.',
      'Verify the repository links and live commit data.',
      'Continue adding entries as work progresses throughout the semester.',
    ],
  },
  {
    id: 'portfolio-one-page-redesign',
    date: '2026-10-20',
    title: 'Redesigning the portfolio as a one-page website',
    summary:
      'Explored a more connected portfolio experience by combining futuristic, brutalist and editorial design influences into a single continuous scrolling website.',
    project: 'Portfolio Workspace',
    relatedSprint: 'portfolio-workspace-sprint-02',
    tasks: [
      'Explored new portfolio design directions using Figma Make.',
      'Combined futuristic, brutalist and editorial design influences.',
      'Experimented with oversized text style, uneven layouts and strong contrast.',
      'Designed a continuous one-page website for the main portfolio content.',
      'Looked at how projects, personal information and development activity should fit into the new design.',
    ],
    problemsSolved: [
      'Moved away from a usual multi-page developer portfolio toward a more unique and connected design experience.',
      'Created a stronger design direction that could showcase software projects without looking like a generic frontend template.',
    ],
    technologies: ['Vue 3', 'TypeScript', 'Figma Make', 'Tailwind CSS'],
    context:
      'The existing portfolio needed a stronger unique look. I wanted it to show my interests as a software engineer while showing projects and development activity in a more memorable way.',
    goal: 'Make a unique one-page portfolio that combines a strong unique look with useful project and building information.',
    approach:
      'I explored different design references and combined futuristic screen elements with brutalist text style and editorial layout. The design direction used a dark foundation, off-white text and an acid-lime accent colour.',
    implementation:
      'I explored the design in Figma Make and prepared to change the design into the existing Vue application. The planned structure connected the introduction, about information, projects, skills, building journal and contact information in one continuous scrolling experience.',
    challenges: [
      'The design needed to be in its design bold without reducing readability.',
      'The one-page structure needed to accommodate more detailed project and journal content.',
      'The existing application architecture and features needed to be preserved during the redesign.',
    ],
    decisions: [
      'Keep the existing Vue and TypeScript application instead of rebuilding the portfolio with a different framework.',
      'Use a continuous scrolling experience with section-based navigation.',
      'Use design inspiration instead of copying a clear portfolio design.',
      'Focus on text style, layout and order of information over not needed decorative effects.',
    ],
    result:
      'A new design style and one-page portfolio design were created, providing a more unique foundation for the existing application.',
    learned:
      'A strong portfolio design needs to support the content it presents. Design experimentation is valuable, but the design also needs to work with real project descriptions and longer building entries.',
    reflection:
      'Translating a design into an existing application requires clear building guidance. A design reference alone does not guarantee that the resulting page will preserve the planned layout and interactions.',
    nextSteps: [
      'Refine the building against the planned design.',
      'Test the one-page layout at different screen sizes.',
      'Replace remaining sample content with correct information.',
      'Improve the display of projects and building journal entries.',
    ],
  },
  {
    id: 'portfolio-impeccable-redesign',
    date: '2026-11-10',
    title: 'Making a new portfolio design with Impeccable',
    summary:
      'Introduced Impeccable into the workflow to explore a more bold and professionally art-directed portfolio design for a software engineer.',
    project: 'Portfolio Workspace',
    relatedSprint: 'portfolio-workspace-sprint-03',
    tasks: [
      'Installed the Impeccable plugin.',
      'Explored its design-focused commands and capabilities.',
      'Created a detailed design prompt describing my identity and technical interests.',
      'Defined a design style combining futuristic, brutalist and editorial influences.',
      'Specified the desired one-page structure and responsive behaviour.',
    ],
    problemsSolved: [
      'Provided a more organized design workflow instead of relying on generic frontend building instructions.',
      'Created clearer creative and technical requirements for the portfolio redesign.',
    ],
    technologies: ['Impeccable', 'Vue 3', 'TypeScript', 'Tailwind CSS'],
    context:
      'After exploring the portfolio design direction, I wanted to improve how AI-supported building changed creative ideas into an actual screen. A design-focused tool could help make the results more intentional and similar.',
    goal: 'Make a unique developer portfolio that shows technical curiosity, creativity and professionalism.',
    approach:
      'I used Impeccable and provided a detailed design plan describing the planned unique look, website structure, content and technical limits.',
    implementation:
      'The design prompt instructed Impeccable to check the existing repository, work within the current Vue application and make a new one-page website. The design style focused on strong text style, uneven layouts, interactive details and a simple dark colour palette.',
    challenges: [
      'The design needed to look unique without becoming a generic AI-created portfolio.',
      'The creative direction needed to be changed into useful needs for the existing application.',
      'Design improvements could not come at the expense of existing features or responsiveness.',
    ],
    decisions: [
      'Use Impeccable as a design-focused part of the workflow.',
      'Provide a detailed design plan instead of a vague request for a better-looking website.',
      'Keep the existing application stack and content as the foundation for the redesign.',
    ],
    result:
      'Impeccable produced a portfolio design that followed the planned design style more closely and provided a stronger foundation for more refinement.',
    learned:
      'AI-supported frontend building can benefit from more deliberate design direction. Clear design rules help produce a more clear result than simply asking for a modern screen.',
    reflection:
      'visually successful design is only one part of the work. It still needs to be tested with real content, different screen sizes and the real features of the portfolio.',
    nextSteps: [
      'Refine the display of the building journal.',
      'Improve responsive spacing and positioning.',
      'Connect project information to real repository data.',
    ],
  },
  {
    id: 'portfolio-journal-content-refinement',
    date: '2026-11-12',
    title: 'Improving the building journal structure',
    summary:
      'Reviewed the worklog display and underlying journal data to make individual building entries more informative while keeping the journal easy to maintain.',
    project: 'Portfolio Workspace',
    relatedSprint: 'portfolio-workspace-sprint-03',
    tasks: [
      'Reviewed the existing WorkLogEntry data structure.',
      'Found that the first worklog overview showed mainly the summary of each entry.',
      'Explored displaying more information when visitors expand an entry.',
      'Reviewed which journal.ts properties were actually used by the application.',
      'Planned to remove genuinely unused fields and data.',
      'Looked at how optional information should be displayed without making empty sections.',
    ],
    problemsSolved: [
      'Found a gap between the amount of information stored in the journal and the information visitors could actually see.',
      'Found the need to keep the journal data structure aligned with its actual display.',
    ],
    technologies: ['Vue 3', 'TypeScript', 'Vite'],
    context:
      'The journal already contained detailed information about building activities, including tasks, challenges, decisions, results and reflections. But, visitors could mainly see short summaries, meaning much of the documented work was not right away easy to find.',
    goal: 'Make the building journal more informative without making the first overview cluttered or unnecessarily complicated.',
    approach:
      'I reviewed the existing journal structure and looked at which fields would provide useful more context. The plan was to keep the overview short while allowing visitors to explore more detailed information when needed.',
    implementation:
      'The planned improvements included expandable worklog details and a review of journal.ts to find unused properties, constants and entries. The data structure would be kept similar with the fields actually used by the display components.',
    challenges: [
      'Showing more information without too much visitors with long blocks of text.',
      'Removing unused data without accidentally breaking other components.',
      'Keeping optional journal sections similar when some entries contain more information than others.',
    ],
    decisions: [
      'Keep summaries easy to see in the first overview.',
      'Make more worklog information easy to find through an expanded detail view.',
      'Retain useful information even when it is not right away easy to see.',
      'Remove only data that is confirmed to be unused throughout the application.',
    ],
    result:
      'A clearer direction was created for improving the amount of information visitors can access while keeping a easy to handle journal data structure.',
    learned:
      'A data structure should support the information users actually need to see. Storing detailed information is only valuable if the screen provides a useful way to explore it.',
    reflection:
      'The journal should be tested with realistic entries containing different amounts of information. This will help ensure that the expanded layout remains readable and similar.',
    nextSteps: [
      'Implement the expanded worklog display.',
      'Review all journal data references before removing unused properties.',
      'Verify that the journal remains similar across desktop and mobile.',
    ],
  },
  {
    id: 'portfolio-automatic-repository-connection',
    date: '2026-11-17',
    title: 'Planning automatic GitHub and GitLab project connection',
    summary:
      'Planned the transition from hardcoded portfolio projects to automatically received repositories from GitHub and GitLab, while retaining a separate way to present private school projects.',
    project: 'Portfolio Workspace',
    relatedSprint: 'portfolio-workspace-sprint-03',
    tasks: [
      'Reviewed the existing hardcoded project information.',
      'Planned getting public repositories through the GitHub API.',
      'Looked into getting public projects from the HvA GitLab instance.',
      'Found that some school repositories are private and cannot be received anonymously.',
      'Designed an way for by hand configuring selected private school projects.',
      'Looked at project visibility, ordering and duplicate prevention.',
      'Planned similar project metadata and display across both platforms.',
    ],
    problemsSolved: [
      'Found how to reduce by hand maintained project information for public repositories.',
      'Created a separate way for projects that cannot be received because of private school repository access rights.',
    ],
    technologies: ['Vue 3', 'TypeScript', 'GitHub REST API', 'GitLab API', 'Vite'],
    context:
      'The portfolio now relies on by hand defined project information. Since my projects are spread across GitHub and the HvA GitLab environment, keeping all public code project metadata by hand is not ideal.',
    goal: 'Make a project showcase that uses live repository information where possible while still allowing selected private school projects to be presented.',
    approach:
      'I planned to get public code project metadata from GitHub and GitLab, while keeping a separate setup for private projects. This would allow public projects to stay up to date without pretending that private code projects are public.',
    implementation:
      'The planned architecture separates automatically received repositories from by hand configured private school projects. The private projects would have editable display information and a clear Private School Project label. Public projects would use available repository metadata, with selection and ordering controlled separately.',
    challenges: [
      'The HvA GitLab environment may restrict access to private code projects.',
      'Public APIs can have usage limits or return incomplete repository metadata.',
      'Projects may exist on both platforms and need duplicate handling.',
      'API keys must not be exposed in frontend code.',
    ],
    decisions: [
      'Get public repositories automatically.',
      'Keep private school projects by hand configurable.',
      'Clearly find private projects instead of displaying broken or misleading repository links.',
      'Keep project selection and display separate from the API connection.',
    ],
    result:
      'A clearer connection way was created for combining public code project data with by hand maintained private school projects.',
    learned:
      'A automatic connection does not mean every piece of content needs to come from an API. Separating public data retrieval from intentional manual content provides more control and handles access restrictions honestly.',
    reflection:
      'The way still needs to be built and tested against actual GitHub and HvA GitLab answers. API access rights and usage limits should be looked at before deciding on the final architecture.',
    nextSteps: [
      'Check the existing project data and API services.',
      'Implement public GitHub repository retrieval.',
      'Look into and implement public HvA GitLab repository retrieval.',
      'Make a separate setup for private school projects.',
      'Test duplicate handling, project selection and API error states.',
    ],
  },
  {
    id: 'portfolio-one-page-implementation',
    date: '2026-11-18',
    title: 'Turning the portfolio into a one-page website',
    summary:
      'Changed the portfolio from a website with many separate pages into one scrolling page with sections, and made sure old links still work.',
    project: 'Portfolio Workspace',
    relatedSprint: 'portfolio-workspace-sprint-03',
    tasks: [
      'Removed the separate About, Projects, Activity, Journal, Work Log, Sprint Article and Contact pages.',
      'Split the home page into smaller section components for the profile, work, skills, journal and contact parts.',
      'Added a site header that links to the sections on the page.',
      'Changed the router so old page URLs redirect to the matching section on the home page.',
      'Added smooth scrolling to a section when a URL contains a hash.',
      'Removed a large part of the old CSS that was only used by the removed pages.',
    ],
    problemsSolved: [
      'Made the one-page design from my earlier design work an actual part of the application.',
      'Kept old links working, so a link to /projects or /journal does not end on a broken page.',
    ],
    technologies: ['Vue 3', 'TypeScript', 'Vue Router', 'Vite', 'CSS'],
    context:
      'In October I designed a one-page version of the portfolio, but the application still had many separate pages from the first version. The design and the code did not match yet.',
    goal: 'Build the one-page structure in the existing Vue application without breaking the links and data that were already there.',
    approach:
      'I kept the existing Vue and TypeScript setup and the data files, and only changed how the content is shown. Each part of the old pages became a section on one page. Instead of deleting the old routes, I turned them into redirects to the right section.',
    implementation:
      'The home page now uses section components such as ProfileSection, PortfolioWorkSection, SkillsSection, JournalSection and ContactSection. The router has one real page and redirects old paths like /about and /work-log to anchors like #about and #journal. The scrollBehavior function scrolls to the section and keeps some space for the fixed header. In this change about 2,500 lines were removed, most of them old page code and CSS.',
    challenges: [
      'Content from many pages had to fit in one page without making it too long.',
      'Old links from earlier versions of the site needed to keep working.',
      'The fixed header could cover the top of a section after scrolling to it.',
    ],
    decisions: [
      'Redirect old routes to sections instead of removing them.',
      'Keep the content in the existing TypeScript data files and only change the display.',
      'Use smaller section components so the home page stays readable.',
    ],
    result:
      'The portfolio became one scrolling page with sections, and the old URLs now lead to the right part of that page.',
    learned:
      'Removing pages is also a change for visitors who already have links. Redirects are a simple way to change the structure of a site without breaking those links.',
    reflection:
      'The first version of the journal section still showed fixed example text instead of the real work log entries. That part needed more work after this change.',
    nextSteps: [
      'Show the real work log entries in the journal section.',
      'Apply the new design style to all sections.',
      'Test the layout on mobile screens.',
    ],
  },
  {
    id: 'portfolio-repository-integration-build',
    date: '2026-11-22',
    title: 'Building the GitHub and GitLab project list',
    summary:
      'Built the planned connection between public GitHub and GitLab repositories and a small list of private school projects, with filtering, duplicate checks and optional manual selection.',
    project: 'Portfolio Workspace',
    relatedSprint: 'portfolio-workspace-sprint-03',
    tasks: [
      'Added a privateProjects.ts file for school projects that cannot be loaded from the HvA GitLab.',
      'Added a Private School source type and a private note to the project type.',
      'Made the repository URL optional, because private projects do not have a public link.',
      'Filtered out forked, archived and empty GitHub repositories.',
      'Filtered out GitLab projects that are not public, archived or empty.',
      'Added duplicate checks based on the project name.',
      'Added an optional curation list to choose and order public repositories.',
      'Changed the cache key so old cached project data would not be used.',
    ],
    problemsSolved: [
      'Private school projects can now be shown with a clear label instead of a broken repository link.',
      'Empty or unfinished repositories no longer show up as projects.',
      'The same project from GitHub and GitLab is only shown once.',
    ],
    technologies: ['Vue 3', 'TypeScript', 'GitHub REST API', 'GitLab API', 'localStorage'],
    context:
      'The portfolio already loaded public repositories from GitHub and GitLab since October, but it showed everything it found. Some of my most important work is in private HvA repositories, so it was not visible at all. Earlier I planned a better way to handle this.',
    goal: 'Show public repositories automatically while still being able to present selected private school projects in an honest way.',
    approach:
      'I kept the automatic loading for public repositories and added a separate, hand-written list for private school projects. The two lists are combined in one place. The private projects are always shown first, and a public project with the same name is left out.',
    implementation:
      'The fetchProjects function in projects.ts loads GitHub and GitLab at the same time with Promise.allSettled, so one failing source does not stop the other. The public projects are filtered and checked for duplicates by comparing a simplified version of their names. Then the private school projects are added in front. The publicProjectCuration object can be used to only show selected repositories and give them an order. If it is empty, all suitable public repositories are shown. The result is cached in localStorage for 15 minutes.',
    challenges: [
      'Private HvA repositories cannot be loaded without a login, and API tokens should not be placed in frontend code.',
      'Repository names on GitHub and GitLab are not always written the same way, which makes duplicate checks harder.',
      'Without filters, empty test repositories made the project list look unfinished.',
    ],
    decisions: [
      'Keep private school projects in a small manual list instead of trying to load them from the API.',
      'Show a Private School Project label and a short note instead of a repository link.',
      'Make curation optional, so new public repositories can still appear automatically.',
      'Use Promise.allSettled so the page still works when one platform is unavailable.',
    ],
    result:
      'The project section now combines live public repositories with my private school projects. GenAI Exposed is shown as a private school project with a note that it was made during my studies at the HvA.',
    learned:
      'Not all content has to come from an API. Mixing automatic data with a small manual list gave me more control and was more honest than trying to make private projects look public.',
    reflection:
      'Checking duplicates by name works for now, but it can go wrong when two different projects have almost the same name. The curation list is also still empty, so I have not really tested that part with real data yet.',
    nextSteps: [
      'Fill the curation list with the repositories I want to highlight.',
      'Add more private school projects when they are ready to show.',
      'Check how the project list looks when one of the APIs returns an error.',
    ],
  },
  {
    id: 'portfolio-worklog-teacher-feedback',
    date: '2026-11-26',
    title: 'Restructuring the worklog after teacher feedback',
    summary:
      'Used feedback from my teacher to split the worklog per project, focus the expanded entries more on the process, and add support for screenshots.',
    project: 'Portfolio Workspace',
    relatedSprint: 'portfolio-workspace-sprint-03',
    tasks: [
      'Split the work log entries into separate lists for Portfolio Workspace, GenAI Exposed and Japan Activities.',
      'Kept one combined workLogEntries export so the existing components still work.',
      'Removed the old currentProjects and sprintArticles data that was no longer shown on the website.',
      'Renamed the AI Fortune Teller entry IDs and the private project to GenAI Exposed.',
      'Changed the expanded journal view to show the challenges, how I solved them, what I learned and the result.',
      'Added an optional screenshot field to the WorkLogEntry type.',
      'Built a larger screenshot view that opens when a visitor clicks the image and closes with the Escape key.',
      'Changed the log numbers so the oldest entry is number 01.',
    ],
    problemsSolved: [
      'Made the journal easier to update per project instead of keeping all entries in one long list.',
      'Made the expanded entries show more of my thinking process instead of mostly lists of tasks.',
    ],
    technologies: ['Vue 3', 'TypeScript', 'CSS'],
    context:
      'I got feedback from my teacher on the devlogs. The journal file had grown into one long list with all projects mixed together, and it also contained old data for sprint articles and current projects that the one-page website no longer used.',
    goal: 'Make the worklog easier to maintain and make the entries show my development process more clearly.',
    approach:
      'I first changed the data structure, and after that the display. Each project got its own array, and a combined array is still exported for the components. In the display I chose the fields that explain the process best, instead of showing every field.',
    implementation:
      'journal.ts now exports portfolioWorkLogEntries, genAiExposedWorkLogEntries and japanActivitiesWorkLogEntries, and combines them in workLogEntries. The expanded view in HomePage.vue shows the summary, challenges, approach and implementation under "How I solved it", what I learned and the result. The new WorkLogScreenshot type has a src, alt text and caption. The larger image is shown with a Vue Teleport, so it is placed above the rest of the page.',
    challenges: [
      'Changing the structure of a large data file without losing or breaking entries.',
      'Choosing which fields to show, because showing all of them would make every entry very long.',
      'Making the screenshot view work with a keyboard and not only with a mouse.',
    ],
    decisions: [
      'Group entries by project but keep the combined export for compatibility.',
      'Remove data that is no longer used instead of keeping it "just in case".',
      'Show challenges, solutions and lessons in the expanded view, because they explain the process best.',
      'Make screenshots optional so entries without images still look complete.',
    ],
    result:
      'The worklog is now split per project, the old unused data is gone, and the expanded entries focus more on how I worked and what I learned. Entries can also have a screenshot.',
    learned:
      'Feedback on content can also lead to changes in code. The way data is structured decides how easy it is to keep writing and updating the content later.',
    reflection:
      'Some fields like tasks, decisions and next steps are still saved but not shown in the expanded view anymore. I should decide later if they need a place on the website or if they are only useful for me.',
    nextSteps: [
      'Add real screenshots to the entries where they help.',
      'Rewrite the entries in more natural English.',
      'Add entries for the Japan Activities project when there is real work to document.',
    ],
  },
  {
    id: 'portfolio-live-commit-fix',
    date: '2026-12-06',
    title: 'Fixing the live commit activity',
    summary:
      'Found out why recent GitHub commits were not shown on the portfolio and changed the activity service to get the commits in a different way.',
    project: 'Portfolio Workspace',
    relatedSprint: 'portfolio-workspace-sprint-03',
    tasks: [
      'Looked into why the commit activity on the home page stayed empty for GitHub.',
      'Changed the GitHub activity service to use the before and head values of each push event.',
      'Used the GitHub compare API to get the commits between those two values.',
      'Used the commit author from the compare result, with the event user as a fallback.',
      'Showed a short note on the page when an activity source returns an error.',
      'Made sure the loading state always ends, also when loading fails.',
      'Changed the activity cache key so old cached data was not used after the fix.',
    ],
    problemsSolved: [
      'Recent GitHub commits are shown again in the live activity part of the portfolio.',
      'The page no longer stays in a loading state when a request fails.',
    ],
    technologies: ['Vue 3', 'TypeScript', 'GitHub REST API', 'localStorage'],
    context:
      'The portfolio shows recent commits from GitHub and GitLab as proof of activity. The GitHub part was based on the public events API, but the push events did not give the list of commits that my code expected, so no GitHub commits were shown.',
    goal: 'Show real recent GitHub commits again and make the page handle errors in a clear way.',
    approach:
      'Instead of reading the commits directly from the event, I used the information that was still in the push event: the commit before the push and the commit after it. With these two values I could ask GitHub which commits were added in that push.',
    implementation:
      'fetchGithubCommits now filters the push events that have a before and head value. For each of these pushes it calls the compare endpoint (/repos/{repo}/compare/{before}...{head}) and maps the commits to the GitCommit type. All compare requests run with Promise.allSettled, so one failed request does not remove all results. In HomePage.vue the loading code is now inside a try/finally block, and the first activity error is shown as a small status message.',
    challenges: [
      'The code did not crash, it just returned an empty list, so the problem was not easy to see at first.',
      'Every push now needs an extra API request, and GitHub limits the number of requests without a login.',
    ],
    decisions: [
      'Use the compare API instead of depending on the commit list inside the event.',
      'Keep using the existing 10 minute cache to reduce the number of requests.',
      'Show errors on the page instead of hiding them, so it is clear when data is missing.',
    ],
    result:
      'The live activity shows recent GitHub commits again, and visitors see a short note when a source cannot be loaded.',
    learned:
      'External APIs can change or return less data than expected. An empty result is not always correct, so it helps to show errors and to check the actual response data.',
    reflection:
      'The extra compare requests make the GitHub part slower and use more of the request limit. If I push often, this could become a problem, so I should watch it.',
    nextSteps: [
      'Check how many API requests the activity part makes during a normal visit.',
      'Look at moving the API requests to the backend if the request limit becomes a problem.',
    ],
  },
]

export const genAiExposedWorkLogEntries: WorkLogEntry[] = [
  {
    id: 'genai-exposed-concept',
    date: '2026-09-16',
    title: 'Building the AI Fortune Teller concept',
    summary:
      'Explored an interactive crystal-ball concept that uses a conversation with AI to show how assumptions about a visitor can be created from collected information.',
    project: 'AI Fortune Teller',
    tasks: [
      'Defined the first idea for an interactive fortune-telling experience.',
      'Explored how a visitor could speak to the installation instead of filling in a traditional questionnaire.',
      'Outlined how the experience could end by showing assumptions made by the AI.',
    ],
    problemsSolved: [
      'Connected the idea of an entertaining fortune-telling interaction to a clear showing of AI profiling and data privacy.',
    ],
    technologies: ['Generative AI', 'Large Language Models', 'speech recognition', 'Text-to-Speech'],
    context:
      'The GenAI Exposed assignment needed a concept that would let visitors experience generative AI while also making them think critically about its consequences. I explored an AI fortune teller because it gives the visitor a reason to interact with the system without right away making the privacy lesson obvious.',
    goal: 'Build a concept that feels like a playful conversation at first but can later reveal how an AI system interprets information about a person.',
    approach:
      'I looked at a physical crystal ball as the centre of the experience. The visitor would talk to it, the AI would respond in the style of a fortune teller, and the final output would reveal the assumptions made during the conversation. This creates a clear transition from entertainment to reflection.',
    implementation:
      'At this stage, the work focused on the interaction concept and a possible technical pipeline instead of a finished application. The planned flow was speech capture, speech recognition, handling by a language model with a defined persona, and spoken answers through text-to-speech.',
    challenges: [
      'The experience needed to feel natural instead of like a standard chatbot with a decorative crystal ball.',
      'The privacy message needed to become clear through the experience without relying only on a warning at the beginning.',
    ],
    decisions: [
      'Use a conversational screen so visitors actively provide information during the experience.',
      'Present the AI-created assumptions after the conversation to make a moment of reflection.',
    ],
    result:
      'The first concept connected a recognizable fortune-telling experience to the assignment’s focus on generative AI and its social implications.',
    learned:
      'The interaction design is important to the message of an AI prototype. The order in which information is collected and revealed can change how visitors understand the system.',
    reflection:
      'The concept still needs to be tested with users. In particular, it will be important to tell the difference between information a visitor explicitly shares and assumptions the AI generates.',
    nextSteps: [
      'Define the exact information the prototype should collect and steps.',
      'Build a persona and conversation flow for the fortune teller.',
      'Make a design prototype that can be tested before building the complete interaction.',
    ],
  },
  {
    id: 'genai-exposed-persona-prototype',
    date: '2026-09-22',
    title: 'Designing the persona reveal',
    summary:
      'Explored how the AI Fortune Teller could present its results in a printable persona sheet, turning the end of the conversation into a real part of the experience.',
    project: 'AI Fortune Teller',
    relatedSprint: 'genai-exposed-sprint-01',
    tasks: [
      'Explored a printable A4 layout for the persona revealed after a conversation.',
      'Looked at how the design could make the results feel like a finished prototype instead of raw chatbot output.',
      'Separated the display of the persona from the conversation itself.',
    ],
    problemsSolved: ['Found a real output that visitors could read after the conversational interaction.'],
    technologies: ['Generative AI', 'LLM Prompt Design', 'Design Prototyping'],
    context:
      'The original idea relied on revealing the AI’s assumptions after a visitor had spoken to the fortune teller. A plain text answer would show the result, but it would not make a most of all memorable physical prototype.',
    goal: 'Design an output that organizes the AI’s assumptions into a clear, in its design engaging format that could be printed on an A4 sheet.',
    approach:
      'I explored a persona-sheet format with a clear title, organized information, and space for a image of the person described by the AI. The layout needed to be easy to scan and right for use during a prototype showing.',
    implementation:
      'The work focused on the design style and content structure of the planned output. The layout was treated as a prototype that could be improved separately from the speech and language-model components.',
    challenges: [
      'The result needed to look finished while making it clear that the persona was an AI-created meaning, not a verified description of the visitor.',
      'The layout needed to fit an A4 page without making the information difficult to read.',
    ],
    decisions: [
      'Use a organized printable page instead of displaying only an unformatted paragraph.',
      'Treat the persona as the final stage of the interaction, giving visitors something clear to reflect on.',
    ],
    result:
      'The persona sheet became a more real direction for the prototype and created a separate design component that could be tested and improved.',
    learned:
      'The output format is part of the user experience. order of information can help people tell the difference the AI’s claims, the information behind them, and the doubt of its results.',
    reflection:
      'The design should avoid making based on assumptions AI results look scientifically verified. The final layout should make the difference between shared information and created assumptions understandable.',
    nextSteps: [
      'Refine the A4 layout and test its readability at print size.',
      'Determine which information should appear on the persona sheet.',
      'Connect the planned output to the conversation flow and ethical review.',
    ],
  },
  {
    id: 'genai-exposed-data-safety',
    date: '2026-10-06',
    title: 'Focusing the ethical review on data safety',
    summary:
      'Narrowed the main concern of the AI Fortune Teller to data safety and data misuse, examining the risks created when conversational information is used to generate assumptions about a visitor.',
    project: 'AI Fortune Teller',
    relatedSprint: 'genai-exposed-sprint-01',
    tasks: [
      'Defined data safety as the main dark value for the prototype.',
      'Explored the difference between protecting data and exposing it to access by people who are not allowed or unexpected use.',
      'Connected the ethical concern to the information collected during the planned conversation.',
      'Found the need to explain the ethical review using reliable sources.',
    ],
    problemsSolved: [
      'Gave the prototype a clearer main concern instead of trying to address every possible risk of generative AI at once.',
    ],
    technologies: ['Generative AI', 'LLM Prompt Design', 'Privacy by Design'],
    context:
      'The fortune-teller concept depends on information shared by a visitor and on the AI’s meaning of that information. This creates an opportunity to examine what happens when data is exposed, reused, or understood in ways the visitor does not expect.',
    goal: 'Make the ethical issue clear enough to guide the prototype’s design and its explanation to visitors.',
    approach:
      'I focused on data safety and the related risk of data misuse. This includes the difference between protecting information against access by people who are not allowed, loss, or modification and using information for purposes beyond what a visitor expects.',
    implementation:
      'The main concern was connected to the planned interaction: the system receives conversational input, steps it, and produces a persona-like output. This makes it important to look at what is retained, what is revealed, and how confidently the output describes the visitor.',
    challenges: [
      'The prototype needs to show a privacy risk without showing based on assumptions risks as confirmed behaviour of the building.',
      'The ethical explanation must tell the difference between the information a visitor shares and results created by the model.',
    ],
    decisions: [
      'Use data safety and data misuse as the central main concern for the concept.',
      'Connect the ethical review directly to the visitor’s interaction with the prototype.',
    ],
    result:
      'The concept now has a clearer ethical direction that can inform the technical design, the persona reveal, and the explanation presented to visitors.',
    learned:
      'A useful ethical review needs to be connected to clear design choices. The way data is collected, handled, presented, and retained is as important as the model’s conversational behaviour.',
    reflection:
      'The next iteration should document the actual data flow and tell the difference built safeguards from recommendations that have not yet been built.',
    nextSteps: [
      'Document the planned data flow and how long data is kept.',
      'Review the conversation and persona prompts for misleading or overly confident results.',
      'Use the ethical review to guide the next prototype iteration.',
    ],
  },
  {
    id: 'genai-exposed-technical-architecture',
    date: '2026-10-16',
    title: 'Defining the technical architecture of GenAI Exposed',
    summary:
      'Changed the AI Fortune Teller concept into a technical architecture by dividing the experience into separate components for speech, image recognition, language handling and audio output.',
    project: 'AI Fortune Teller',
    relatedSprint: 'genai-exposed-sprint-01',
    tasks: [
      'Mapped out the technical pipeline required for the interactive experience.',
      'Found speech recognition, image recognition, LLM handling and text-to-speech as separate components.',
      'Divided technical tasks within the project team.',
      'Defined image recognition as my main building responsibility.',
      'Looked at how information from different components could be combined into one final persona.',
    ],
    problemsSolved: [
      'Turned a broad interactive concept into smaller software components that could be built and connected separately.',
    ],
    technologies: [
      'Python',
      'Generative AI',
      'Large Language Models',
      'speech recognition',
      'Text-to-Speech',
      'Computer Vision',
    ],
    context:
      'After making the first concept, the next challenge was figuring out how to turn it into a working prototype. The experience required several different AI and multimedia technologies to work together.',
    goal: 'Make a technical foundation that allows visitors to interact with the fortune teller through speech while the system also analyses design information.',
    approach:
      'I broke the experience down into individual components and looked at what information each component would produce. This made it easier to divide building responsibilities and plan the connection between them.',
    implementation:
      'The planned steps consisted of speech capture, speech recognition, image recognition, language-model handling and spoken answers. The image recognition component would produce organized observations and assumptions that could later be combined with information from the conversation.',
    challenges: [
      'Different components needed to exchange information in a similar format.',
      'The final persona needed to tell the difference between information explicitly shared by the visitor and assumptions created by AI.',
      'The architecture needed to remain easy to handle for a team building separate components.',
    ],
    decisions: [
      'Build image recognition as a separate component instead of combining everything into one application.',
      'Use organized data to make communication between components easier.',
      'Keep the final persona creation separate from the individual input-handling components.',
    ],
    result:
      'The project gained a clearer technical direction and a division of responsibilities that could guide the building of the individual components.',
    learned:
      'Breaking a difficult AI experience into smaller components makes building more easy to handle, but requires clear agreements about data formats and connection.',
    reflection:
      'The architecture still needed to be tested through actual connection. A component working on its own does not automatically mean it will work correctly as part of the complete experience.',
    nextSteps: [
      'Research right image recognition models.',
      'Define the JSON structure for design observations and assumptions.',
      'Build and test the image recognition component on its own.',
    ],
  },
  {
    id: 'genai-exposed-image-recognition-design',
    date: '2026-10-20',
    title: 'Researching image recognition and responsible AI assumptions',
    summary:
      'Explored how image recognition could find easy to see characteristics of visitors and turn those observations into cautious, experimental assumptions without showing assumptionwork as fact.',
    project: 'AI Fortune Teller',
    relatedSprint: 'genai-exposed-sprint-02',
    tasks: [
      'Researched how a vision-language model could analyse webcam images.',
      'Defined the difference between directly easy to see observations and AI-created assumptions.',
      'Explored examples of assumptions based on clothing and accessories.',
      'Designed a organized JSON output for observations and assumptions.',
      'Found sensitive characteristics and types of assumptions that should be avoided.',
      'Looked at certainty levels and explanations for created assumptions.',
    ],
    problemsSolved: [
      'Created a difference between what the camera can visibly find and what the AI merely interprets from those observations.',
      'Created clearer boundaries for making personal but based on assumptions assumptions.',
    ],
    technologies: ['Computer Vision', 'vision-language models', 'JSON', 'Prompt Engineering', 'Generative AI'],
    context:
      'The image recognition component needed to add something interesting to the fortune teller experience. Simply describing objects in an image would not make the personal interaction planned by the concept.',
    goal: 'Build an way that allows the AI to make interesting assumptions based on easy to see information while showing the doubt of those results.',
    approach:
      "I explored separating the model output into two categories. Observations describe easy to see characteristics, while assumptions understand those observations. For example, a sports shirt could lead to a possible interest in sports, but should not be treated as proof of someone's hobbies.",
    implementation:
      'I designed a JSON-based output structure with separate observation and assumption fields. assumptions were planned to reference the observation they were based on and include a confidence level. I also created limits to prevent sensitive personal results.',
    challenges: [
      'The assumptions needed to feel personal and interesting without becoming overly intrusive.',
      'The model could easily present assumptions as facts if the prompt did not make clear boundaries.',
      'The output needed to remain predictable enough for connection with the rest of the application.',
    ],
    decisions: [
      'Separate easy to see observations from experimental assumptions.',
      'Require assumptions to be connected to an actual observation.',
      'Use certainty levels to show doubt.',
      'Avoid sensitive personal characteristics and results that cannot reasonably be derived from easy to see information.',
    ],
    result:
      'A clearer way was created for the image recognition component, including its output structure and the boundaries within which the model should operate.',
    learned:
      'The way an AI system shows doubt is just as important as the information it produces. A plausible-sounding assumption can easily be mistaken for a verified fact.',
    reflection:
      'The planned boundaries needed to be tested against real AI answers. A carefully written prompt does not guarantee that a model will always follow its instructions.',
    nextSteps: [
      'Test different vision-language models with real webcam images.',
      'Implement the JSON answer structure.',
      'Test whether the created assumptions are interesting, understandable and appropriately cautious.',
    ],
  },
  {
    id: 'genai-exposed-local-vision-models',
    date: '2026-10-23',
    title: 'Exploring local vision models with Ollama',
    summary:
      'Looked into whether image recognition could run locally instead of relying on a cloud-based AI service, taking hardware limits, answer speed and visitor privacy into account.',
    project: 'AI Fortune Teller',
    relatedSprint: 'genai-exposed-sprint-02',
    tasks: [
      'At first explored using a cloud-based AI API for image recognition.',
      'Looked into the possibility of running vision-language models locally.',
      'Reviewed available hardware and its limits.',
      'Explored different models available through Ollama.',
      'Tested Qwen3-VL, Gemma and Llama model options.',
      'Compared answer quality and time needed.',
    ],
    problemsSolved: [
      'Found a possible local way that avoids sending webcam images to an external AI service.',
      'Narrowed down the available models to options that could be tested on the building computer.',
    ],
    technologies: ['Python', 'Ollama', 'Qwen3-VL', 'Gemma', 'Llama', 'vision-language models'],
    context:
      'The image recognition component would steps camera images of visitors. Using a cloud-based service was at first looked at, but handling images locally offered possible privacy benefits and greater control over the data.',
    goal: 'Determine whether a local vision-language model could provide well enough useful results without requiring more powerful hardware.',
    approach:
      'I looked into locally available models and tested their ability to understand images. I also looked at the limits of the building computer, which has 16 GB of RAM and Intel Iris Xe graphics instead of a dedicated NVIDIA or AMD GPU.',
    implementation:
      'I used Ollama to explore models including qwen3-vl:2b, gemma4:e2b and llama3.2:3b. The tests focused on whether the models could accept image input, return usable descriptions and operate within a reasonable amount of time.',
    challenges: [
      'The available hardware limited which models and setups were useful.',
      'Some model setups produced slow answers or output that was not right away usable.',
      'The model needed to understand design information instead of simply steps text prompts.',
    ],
    decisions: [
      'Look into local AI handling before committing to an external AI service.',
      'Focus on smaller vision-language models that could run on the available hardware.',
      'Test actual answer quality and speed instead of choosing a model based only on its specifications.',
    ],
    result:
      'Ollama provided a useful way to experiment with local vision-language models and find right candidates for the prototype.',
    learned:
      'Running AI locally introduces different trade-offs from using cloud services. Hardware limits, model size and AI handling speed all influence the final user experience.',
    reflection:
      'The first model tests showed that choosing a model was only part of the challenge. The setup and format of the request also had a important effect on the result.',
    nextSteps: [
      'Find a reliable model setup that returns usable image descriptions.',
      'Connect webcam input with the local AI handling steps.',
      'Improve the prompt and how often requests are made to keep answer times easy to handle.',
    ],
  },
  {
    id: 'genai-exposed-image-recognition-application',
    date: '2026-10-27',
    title: 'Building the standalone image recognition application',
    summary:
      'Built a separate desktop application for testing the image recognition component, combining webcam input, local AI handling and a organized JSON output screen.',
    project: 'AI Fortune Teller',
    relatedSprint: 'genai-exposed-sprint-02',
    tasks: [
      'Built a separate application using Python and PySide6.',
      'Built webcam selection and camera input.',
      'Designed a side-by-side screen for the webcam and recognition results.',
      'Connected the application to the local Ollama model.',
      'Planned a single organized answer containing observations and assumptions.',
      'Looked at adjustable image recognition instead of continuously handling every frame.',
      'Built temporary session data handling and cleanup when the application stops.',
    ],
    problemsSolved: [
      'Created a way to test image recognition on its own from the other GenAI Exposed components.',
      'Made it easier to check the model output while testing different camera inputs and prompts.',
    ],
    technologies: ['Python', 'PySide6', 'OpenCV', 'Ollama', 'Qwen3-VL', 'JSON'],
    context:
      'Testing image recognition through individual scripts was not ideal for repeatedly evaluating the camera input and model output. A small desktop screen would make building and debugging more useful.',
    goal: 'Build a standalone testing application that allows me to check webcam input and the AI-created analysis in one place.',
    approach:
      'I used PySide6 for the desktop screen and OpenCV for webcam access. The screen was designed to show the selected camera alongside the organized recognition output, making it easier to test the model during building.',
    implementation:
      'The application was designed around a webcam preview and a separate JSON result panel. The backend shows with Ollama to analyse images. I also looked at adjustable how often requests are made to avoid not needed handling and temporary session storage so that session information would not remain after stopping the application.',
    challenges: [
      'Webcam access and camera selection needed to work correctly on Windows.',
      'The local model could take long enough to affect the interaction if requests were made too frequently.',
      'The application needed to handle incomplete or unexpected model answers.',
    ],
    decisions: [
      'Use PySide6 to make a standalone desktop testing screen.',
      'Keep the camera preview and JSON output easy to see next to each other.',
      'Use organized output so the results can later be connected with other components.',
      'Avoid retaining session information beyond the active testing session.',
    ],
    result:
      'A dedicated desktop application provided a more useful environment for building and evaluating the image recognition component on its own.',
    learned:
      'A separate testing screen can make AI building a lot easier because it provides immediate visibility into both the input and the model output.',
    reflection:
      'The application still needed reliable camera handling and a model setup that consistently returned valid results. Performance also needed to be looked at before integrating the component into the physical installation.',
    nextSteps: [
      'Resolve camera initialization and selection issues.',
      'Improve the how well it works of the local model answers.',
      'Refine the output prompt and answer handling.',
      'Prepare the component for connection with the main prototype.',
    ],
  },
  {
    id: 'genai-exposed-local-vision-debugging',
    date: '2026-11-03',
    title: 'Getting local image recognition working well',
    summary:
      'Looked into why the local vision model sometimes returned empty answers and found a working Qwen3-VL setup that could successfully describe webcam images.',
    project: 'AI Fortune Teller',
    relatedSprint: 'genai-exposed-sprint-02',
    tasks: [
      'Looked into model answers that contained no usable text.',
      'Compared the available Qwen3-VL model setups.',
      'Tested the qwen3-vl:2b and qwen3-vl:2b-instruct setups.',
      'Checked the local model steps and resource usage.',
      'Measured the reply time of a successful image recognition request.',
      'Verified that the model could return content from an image.',
    ],
    problemsSolved: [
      'Found a model setup that returned usable image descriptions instead of empty content.',
      'Created a working starting point for more building of the image recognition component.',
    ],
    technologies: ['Python', 'Ollama', 'Qwen3-VL', 'vision-language models', 'JSON'],
    context:
      'Even though the local model was running and receiving image input, some requests resulted in answers without usable content. This prevented the image recognition component from well providing information to the rest of the application.',
    goal: 'Find out why the model was not returning usable descriptions and make a reliable setup for local image recognition.',
    approach:
      'I compared model setups and inspected their answers instead of assuming that a running Ollama steps meant the image recognition request was working correctly.',
    implementation:
      'Testing showed that the qwen3-vl:2b-instruct setup successfully returned content from image input. One successful test completed in about 8.41 seconds, providing a useful performance starting point for the prototype.',
    challenges: [
      'A model could appear to steps an image successfully while returning an empty content field.',
      'It was needed to tell the difference between model execution problems and problems with the returned answer.',
      'The available hardware limited how much model performance could be improved.',
    ],
    decisions: [
      'Use the working Instruct setup as the starting point for more testing.',
      'Test the actual answer content instead of relying only on whether the model request completed.',
      'Keep reply time in mind when designing the interaction how often.',
    ],
    result:
      'Local image recognition successfully returned usable image descriptions, allowing building to continue with a working vision-language model.',
    learned:
      'Debugging AI integrations requires checking the complete answer structure, not just whether the request succeeds. Model variants can behave differently even when their names are similar.',
    reflection:
      'A reply time of about eight seconds was a good start, but the complete experience still needed to be tested with the real camera use and more prompts.',
    nextSteps: [
      'Improve the prompt for more similar observations and assumptions.',
      'Test the model with different images and lighting conditions.',
      'Connect the working setup into the desktop application.',
    ],
  },
  {
    id: 'genai-exposed-prompt-improvement',
    date: '2026-11-06',
    title: 'Improving the image recognition prompt',
    summary:
      'Improved the local vision model prompt to produce more useful personal assumptions while reducing not needed instructions, token usage and answer extra work.',
    project: 'AI Fortune Teller',
    relatedSprint: 'genai-exposed-sprint-02',
    tasks: [
      'Reviewed the existing image recognition prompt.',
      'Reduced not needed instructions and lengthy explanations.',
      'Limited the number of observations and assumptions.',
      'Required assumptions to reference the observations they were based on.',
      'Added certainty levels to the created assumptions.',
      'Reinforced restrictions around sensitive personal characteristics.',
      'Tested examples involving clothing and accessories.',
    ],
    problemsSolved: [
      'Reduced not needed prompt difficulty for a small local model.',
      'Improved the structure and relevance of the created assumptions.',
      'Made the output more right for use in the final persona.',
    ],
    technologies: ['Ollama', 'Qwen3-VL', 'Prompt Engineering', 'JSON', 'Generative AI'],
    context:
      'The first prompt contained many detailed instructions, but the local model had limited resources and a relatively small context size. The prompt needed to produce useful results without using not needed tokens.',
    goal: 'Make a shorter and more effective prompt that produces organized observations and interesting but cautious assumptions.',
    approach:
      'I focused on keeping only the instructions that directly influence the quality and safety of the output. I also explored how to make assumptions more personal through easy to see characteristics without allowing the model to make sensitive or unsupported results.',
    implementation:
      'The prompt was improved to limit the number of observations and assumptions, require a direct connection between assumptions and easy to see evidence, and include certainty levels. The JSON structure remained short so that the application could steps the result more easily.',
    challenges: [
      'A shorter prompt still needed to show all important limits.',
      'The assumptions needed to be more interesting without becoming misleading.',
      'The model needed to return similar organized output instead of lengthy explanations.',
    ],
    decisions: [
      'Focus on short instructions over lengthy descriptions.',
      'Limit the number of created observations and assumptions.',
      'Require assumptions to reference their helping observations.',
      'Keep doubt easy to see through certainty levels.',
    ],
    result:
      'The image recognition prompt became more attentioned and better suited to the limits of the local vision model.',
    learned:
      'More instructions do not necessarily produce better AI results. A short prompt with clear priorities can be more effective, most of all when working with smaller local models.',
    reflection:
      'The prompt still needs to be tested with different people and design situations. A model producing valid JSON does not automatically mean its assumptions are useful or right.',
    nextSteps: [
      'Test the prompt with a wider range of webcam images.',
      'Test the relevance and consistency of the created assumptions.',
      'Use the output in the final persona creation steps.',
    ],
  },
  {
    id: 'genai-exposed-sprint-review-and-user-testing',
    date: '2026-11-27',
    title: 'Reviewing the installation and planning user tests',
    summary:
      'Reviewed the GenAI Exposed installation and collected feedback about the visitor experience, while planning user tests to check how people understand and use the AI interaction.',
    project: 'AI Fortune Teller',
    relatedSprint: 'genai-exposed-sprint-03',
    tasks: [
      'Reviewed feedback from the sprint review.',
      'Looked at how the physical installation invites visitors to take part.',
      'Reviewed the setup with a desk, chair, screen, button, poster and partitions.',
      'Discussed how to give visitors a clear reason to sit down and talk to the AI.',
      'Reviewed the current LLM integration and its behaviour.',
      'Identified the need to make the AI more critical instead of accepting every answer or statement.',
      'Prepared a user test to check the experience with people from the target group.',
    ],
    problemsSolved: [
      'Found that the installation needs a clearer story so visitors understand why they should take part.',
      'Turned the sprint review feedback into points that can be checked during user testing.',
    ],
    technologies: ['Generative AI', 'Large Language Models', 'LLM Prompt Design', 'User Testing'],
    context:
      'The AI interaction was mostly working, but a working LLM was not enough to make the full installation successful. Visitors also needed to understand why they should sit down and talk to the AI, and the team needed to test whether the experience communicated its message.',
    goal: 'Improve the visitor experience and find out whether people from the target group understand the purpose of the installation and the AI interaction.',
    approach:
      'I reviewed the sprint review feedback and separated technical improvements from improvements to the visitor experience. I focused on making the AI more critical and on preparing a user test that checks how visitors understand and respond to the installation.',
    implementation:
      'The LLM was already integrated and mostly working. The next work was to improve its responses and test the experience with the target group. The user test was planned around the installation, the conversation with the AI, and what visitors understand from the result.',
    challenges: [
      'A working conversation does not automatically make the purpose of the installation clear.',
      'The AI needs to respond in a more critical way instead of simply agreeing with the visitor.',
      'The user test needs to check both the interaction and the message visitors take away from it.',
    ],
    decisions: [
      'Use the sprint review feedback to guide the next improvements.',
      'Focus user testing on the target group instead of only testing the application within the development team.',
      'Test whether the installation gives visitors a clear reason to sit down and start a conversation.',
    ],
    result:
      'The sprint review gave the team clear points to improve, and a user test was prepared to check the installation and the AI interaction with the target group.',
    learned:
      'A working technical solution is only one part of an interactive installation. The reason to take part and the message visitors understand are just as important.',
    reflection:
      'The feedback still needs to be checked with real visitors. Their responses will show whether the changes make the experience clearer and whether the AI behaves critically enough.',
    nextSteps: [
      'Run the user test with people from the target group.',
      'Use the test results to improve the installation and conversation.',
      'Improve the LLM prompt so the AI responds more critically.',
      'Check whether visitors understand the message about AI assumptions and profiling.',
    ],
  },

]

/** Work log entries for the Japan Activities travel website. */
export const japanActivitiesWorkLogEntries: WorkLogEntry[] = [
  {
    id: 'japan-activities-website-planning',
    date: '2026-12-10',
    title: 'Planning the Japan Activities website',
    summary:
      'Defined the purpose and main features of a personal travel website for saving, discovering and planning activities in Japan and other countries.',
    project: 'Japan Activities',
    tasks: [
      'Explored different apps for saving places and activities while travelling.',
      'Defined the website as a personal bucket list and travel planning tool.',
      'Planned a map where saved places can be viewed and explored.',
      'Defined categories for places, activities, food, shopping, nature and events.',
      'Planned accounts, personal lists and public collections.',
      'Explored features for trip planning, visited places, reviews and budgets.',
      'Chose Vue 3 and TypeScript for the frontend.',
      'Planned a Spring Boot API and PostgreSQL database for the backend.',
    ],
    problemsSolved: [
      'Created one clear place to save and organize travel ideas instead of spreading them across different apps and lists.',
      'Defined the difference between saving an activity, planning a visit and marking a place as visited.',
    ],
    technologies: ['Vue 3', 'TypeScript', 'Spring Boot', 'PostgreSQL', 'REST API'],
    context:
      'I will spend several months in Japan for my minor and want to explore the country outside my study schedule. I also want to keep using the same tool when travelling to other countries. Normal map apps are useful for finding places, but I wanted a more personal way to save ideas and turn them into plans.',
    goal: 'Create a website where users can discover, save, organize and plan places and activities for their trips.',
    approach:
      'I started by defining the main purpose of the website and the features that support it. The bucket list is the main part of the idea. A map helps users see where saved places are, while planning features help turn saved ideas into a trip. I also wanted the project to use a real backend and database instead of relying on hardcoded example data.',
    implementation:
      'The planned frontend uses Vue 3 and TypeScript. A Spring Boot backend will provide the API, with PostgreSQL used to store the application data. The plan includes accounts, saved activities, map views, trip planning, events, budgets and reviews. The application should also use external place data where useful and store its own user data.',
    challenges: [
      'The website needs to support both quick activity saving and more detailed trip planning.',
      'The amount of planned features could make the project too large if the main purpose is not kept clear.',
      'External place information and user-created data need to work together without becoming one hardcoded list.',
    ],
    decisions: [
      'Make the personal bucket list the main feature of the website.',
      'Use a map as an important way to explore saved places.',
      'Support both Japan and other countries instead of building a Japan-only website.',
      'Use Vue 3, TypeScript, Spring Boot and PostgreSQL for a full-stack application.',
      'Keep the application based on normal application logic and data, without making AI a required part of it.',
    ],
    result:
      'The project has a clearer purpose, feature list and technical direction. This provides a starting point for building the application in smaller steps.',
    learned:
      'It is important to define the main purpose of an application before adding many features. A bucket list, map and trip planner can support each other, but they should still have clear roles.',
    reflection:
      'The idea contains many possible features, so the first version should focus on the main bucket list and saving places. More advanced planning and community features can be added after the basic structure works.',
    nextSteps: [
      'Check the existing project structure and current implementation.',
      'Define the first version of the database and API.',
      'Build the basic way to save, edit and view activities.',
      'Add the map and connect it to saved places.',
      'Keep the worklog updated with features that are actually completed.',
    ],
  },
  {
    id: 'japan-activities-discovery-prototype',
    date: '2026-12-10',
    title: 'Building a first map and trip planner prototype',
    summary:
      'Built a first working prototype to try out the main ideas: searching and filtering activities, showing them on a map, saving favourites and planning a trip per day.',
    project: 'Japan Activities',
    tasks: [
      'Set up a small Vite and TypeScript project for the prototype.',
      'Defined an Activity type with a category, region, location, price, duration, seasons and tags.',
      'Added 140 example activities across Japan, split into an east and a west data file.',
      'Added a check that skips activities with missing fields or a location outside Japan.',
      'Built search and filters for category, region, price, season, duration and type of visitor.',
      'Showed the activities on a Leaflet map with grouped markers.',
      'Added favourites and a trip planner where activities are placed on a day.',
      'Drew the trip route on the map and made it possible to share a trip with a link.',
      'Added a "near me" option and a light and dark theme.',
      'Wrote unit tests for the data check and the filter logic.',
    ],
    problemsSolved: [
      'Turned the feature ideas from the planning into something I can click through and test.',
      'Made sure one wrong activity in the data does not break the whole page.',
    ],
    technologies: ['TypeScript', 'Vite', 'Leaflet', 'Vitest', 'localStorage'],
    context:
      'After planning the features and the full-stack setup, I wanted to see how the main ideas would work in practice. Most important were the map, filtering and planning, because they decide how useful the bucket list will be.',
    goal: 'Build a small working version to test the main features before starting the real application with a backend and database.',
    approach:
      'I build the prototype in one session. I kept it small on purpose: plain TypeScript without a framework, example data in JSON files and the browser storage for saved data. This made it possible to focus on how the features work together instead of on the setup.',
    implementation:
      'The data is loaded from two JSON files and checked by isValidActivity before it is used. The filters and search are in a separate filters.ts file, where search also ignores accents, so "Kyoto" and "Kyōto" both match. A small Store class keeps the state and saves favourites and the trip in localStorage. map.ts uses Leaflet with marker clustering and draws a line between the stops of a trip. A trip can be copied as text or shared as a link with the trip in the URL. There are 17 unit tests for the data check and the filters, and they all pass.',
    challenges: [
      'The prototype uses hardcoded example data, while the real application should not depend on it.',
      'Saved favourites and trips only exist in one browser, because there are no accounts or database yet.',
      'Many activities are close to each other in big cities, so the map needs grouped markers to stay readable.',
    ],
    decisions: [
      'Build a quick prototype first to test the ideas before building the full-stack version.',
      'Use Leaflet for the map, because it is free and works without an API key.',
      'Check the activity data when it is loaded, so wrong data is skipped instead of crashing the page.',
      'Keep the filter logic separate from the display so it can be tested.',
    ],
    result:
      'There is now a working prototype where I can search and filter activities, see them on a map, save favourites and plan a simple trip. It is a test version and not the final architecture.',
    learned:
      'A quick prototype helps to see which features are useful before spending time on the backend. I still need to check the code and decide what to keep for the real version.',
    reflection:
      'The prototype does not match the planned architecture yet. It has no Vue, no Spring Boot backend, no PostgreSQL database and no accounts. The example activity data also still needs to be checked, because it was not written by me. I should treat this version as a way to test ideas and not as the start of the final code.',
    nextSteps: [
      'Decide which parts of the prototype to keep, such as the filter logic and the Activity type.',
      'Design the database tables for users, saved activities and trips.',
      'Start the Spring Boot API and the Vue frontend.',
      'Replace the hardcoded example data with data from my own database and an external place API.',
    ],
  },
]

/** Combined list for existing journal components. */
export const workLogEntries: WorkLogEntry[] = [
  ...portfolioWorkLogEntries,
  ...genAiExposedWorkLogEntries,
  ...japanActivitiesWorkLogEntries,
]
