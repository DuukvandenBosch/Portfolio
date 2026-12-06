<template>
  <div class="console-shell">
    <aside class="console-rail" aria-label="Portfolio navigation">
      <a class="console-mark" href="#top" aria-label="Duuk van den Bosch home">DVDB<span>/SYS</span></a>
      <div class="rail-status">
        <span class="status-dot" aria-hidden="true"></span><span>Available for<br />good problems</span>
      </div>
      <nav class="rail-nav">
        <a
          v-for="channel in channels"
          :key="channel.id"
          :href="`#${channel.id}`"
          :class="{ active: activeChannel === channel.id }"
          @click="activeChannel = channel.id"
          ><span>{{ channel.label }}</span
          ><small>{{ channel.code }}</small></a
        >
      </nav>
      <div class="rail-footer"><span>NL / 2026</span></div>
    </aside>

    <div class="console-content">
      <header class="topline">
        <span>Software engineer / portfolio system</span
        ><span class="topline__right"><span class="signal-live">Live</span> Public data, private thinking</span>
      </header>

      <section id="home" data-section class="signal-hero">
        <div class="hero-copy">
          <p class="console-kicker">Duuk van den Bosch / HBO-ICT</p>
          <h1>Duuk<br />van den Bosch</h1>
          <p class="hero-lede">
            Software engineering student exploring the space between robust systems, useful interfaces, and the
            questions that make both worth building.
          </p>
          <a class="signal-action" href="#work"
            ><span>Inspect the work</span><span class="action-line" aria-hidden="true"></span
          ></a>
        </div>
        <div class="hero-instrument" aria-label="Repository activity signal">
          <div class="instrument-head">
            <span>ACTIVITY / 15 MIN CACHE</span><span>{{ activityLabel }}</span>
          </div>
          <div class="signal-graph" :class="{ 'is-empty': !activity.commits.length }" aria-hidden="true">
            <i v-for="(bar, index) in signalBars" :key="index" :style="{ height: `${bar}%` }"></i>
          </div>
          <div class="instrument-readout">
            <strong>{{ activity.commits.length ? activity.commits.length : '—' }}</strong
            ><span>recent public<br />commit signals</span>
          </div>
          <p class="instrument-note">
            {{
              activity.commits.length
                ? 'GitHub + HvA GitLab / normalized activity'
                : 'Public activity will appear here when available'
            }}
          </p>
          <p v-if="activity.errors.length" class="instrument-note" role="status">
            Activity note: {{ activity.errors[0] }}
          </p>
        </div>
        <div class="hero-coordinates" aria-hidden="true">
          <span>01</span><span>WORK / SIGNAL / TRACE</span><span>Scroll to enter</span>
        </div>
      </section>

      <section id="work" data-section class="channel-section work-channel">
        <div class="section-index"><span>CH. 01</span><span>Selected work</span></div>
        <div class="channel-intro">
          <h2>Systems with<br /><em>a reason</em></h2>
          <p>
            Selected projects, experiments, and public repository evidence. Open a signal to see what it is doing, how
            it is built, and where to follow it.
          </p>
        </div>
        <div class="project-instrument" :class="{ 'is-loading': projectsLoading }">
          <div class="project-instrument__head">
            <span>PROJECT CHANNEL</span
            ><span>{{ projects.length ? `${projects.length} signals` : 'Scanning repositories' }}</span>
          </div>
          <article
            v-for="(project, index) in projectRows"
            :key="project.id"
            class="project-signal"
            :class="{ open: openProject === project.id }"
          >
            <button
              type="button"
              class="project-signal__trigger"
              :aria-expanded="openProject === project.id"
              @click="toggleProject(project.id)"
            >
              <span class="project-signal__number">0{{ index + 1 }}</span
              ><span class="project-signal__name">{{ project.name }}</span
              ><span class="project-signal__type">{{ project.label }}</span
              ><span class="project-signal__state">{{ openProject === project.id ? 'Close' : 'Inspect' }}</span>
            </button>
            <div v-if="openProject === project.id" class="project-signal__detail">
              <p>{{ project.description }}</p>
              <div class="detail-meta">
                <span>{{ project.technologies.join(' · ') }}</span
                ><span v-if="project.updatedAt">Updated {{ formatDate(project.updatedAt) }}</span
                ><span v-if="project.private" class="private-project-note">{{ project.privateNote }}</span
                ><a v-else-if="project.url" :href="project.url" target="_blank" rel="noreferrer">Open repository</a
                ><span v-else>Private repository / link unavailable</span>
              </div>
            </div>
          </article>
          <p v-if="projectsLoading" class="data-note" role="status">
            Scanning public GitHub and HvA GitLab repositories…
          </p>
          <p v-else-if="!projectRows.length && !projectErrors.length" class="data-note" role="status">
            No eligible public repositories were found.
          </p>
          <p v-if="projectErrors.length" class="data-note" role="status">
            Repository note: {{ projectErrors[0] }} Private school projects remain visible.
          </p>
        </div>
      </section>

      <section id="about" data-section class="channel-section about-channel">
        <div class="section-index"><span>CH. 02</span><span>Profile / context</span></div>
        <div class="profile-grid">
          <div class="profile-heading">
            <p class="console-kicker">Human logic / machine logic</p>
            <h2>Curious about<br /><em>the whole system</em></h2>
          </div>
          <figure class="profile-image">
            <img :src="profileImage" alt="Portrait of Duuk van den Bosch" @error="showProfilePlaceholder" />
          </figure>
          <div class="profile-copy">
            <p>{{ aboutData.introduction }}</p>
            <p>{{ aboutData.profile }}</p>
            <a class="text-action" href="#contact">Talk through a problem</a>
          </div>
        </div>
        <div class="record-grid">
          <div class="record-block">
            <span class="record-label">EXPERIENCE</span>
            <div v-for="item in aboutData.experience.slice(0, 3)" :key="item.organization" class="record-row">
              <span>{{ item.period }}</span
              ><strong>{{ item.role }}</strong
              ><small>{{ item.organization }}</small>
            </div>
          </div>
          <div class="record-block">
            <span class="record-label">EDUCATION</span>
            <div v-for="item in aboutData.education.slice(0, 2)" :key="item.organization" class="record-row">
              <span>{{ item.period }}</span
              ><strong>{{ item.role }}</strong
              ><small>{{ item.organization }}</small>
            </div>
          </div>
        </div>
      </section>

      <section id="stack" data-section class="channel-section stack-channel">
        <div class="section-index"><span>CH. 03</span><span>Technical field</span></div>
        <div class="stack-heading">
          <h2>Tools are<br /><em>thinking made visible</em></h2>
          <p>From domain logic to the interface that explains it, I like understanding how the pieces hold together.</p>
        </div>
        <div class="skill-matrix">
          <div v-for="(items, group) in skillGroups" :key="group" class="skill-row">
            <span class="skill-row__label">{{ group }}</span>
            <div class="skill-row__items">
              <span v-for="item in items" :key="item">{{ item }}</span>
            </div>
            <span class="skill-row__mark" aria-hidden="true"></span>
          </div>
        </div>
      </section>

      <section id="journal" data-section class="channel-section journal-channel">
        <div class="section-index"><span>CH. 04</span><span>Development journal</span></div>
        <div class="journal-heading">
          <h2>What changed<br /><em>while building</em></h2>
          <p>
            A work log for decisions, experiments, problems, and the lessons that do not fit inside a commit message.
          </p>
        </div>
        <div class="journal-list" tabindex="0" aria-label="Scrollable development journal">
          <article
            v-for="(entry, index) in journalEntries"
            :key="entry.id"
            class="journal-signal"
            :class="{ open: openEntry === entry.id }"
          >
            <button
              type="button"
              :aria-expanded="openEntry === entry.id"
              :aria-controls="`journal-detail-${entry.id}`"
              @click="openEntry = openEntry === entry.id ? '' : entry.id"
            >
              <span>LOG / {{ String(journalEntries.length - index).padStart(2, '0') }}</span
              ><strong>{{ entry.title }}</strong
              ><small>{{ formatDate(entry.date) }}</small
              ><b>{{ openEntry === entry.id ? 'Close' : 'Read' }}</b>
            </button>
            <div v-if="openEntry === entry.id" :id="`journal-detail-${entry.id}`" class="journal-signal__body">
              <div class="journal-summary">
                <p>{{ entry.summary }}</p>
                <span
                  >{{ entry.project
                  }}<template v-if="entry.relatedSprint"> / {{ formatSprint(entry.relatedSprint) }}</template></span
                >
              </div>
              <div v-if="entry.challenges?.length" class="journal-detail-block">
                <span class="journal-detail-label">CHALLENGES</span>
                <ul>
                  <li v-for="challenge in entry.challenges" :key="challenge">{{ challenge }}</li>
                </ul>
              </div>
              <div v-if="entry.approach || entry.implementation" class="journal-detail-block">
                <span class="journal-detail-label">HOW I SOLVED IT</span>
                <p v-if="entry.approach">{{ entry.approach }}</p>
                <p v-if="entry.implementation">{{ entry.implementation }}</p>
              </div>
              <div v-if="entry.learned" class="journal-detail-block">
                <span class="journal-detail-label">WHAT I LEARNED</span>
                <p>{{ entry.learned }}</p>
              </div>
              <div v-if="entry.result" class="journal-detail-block">
                <span class="journal-detail-label">THE RESULT</span>
                <p>{{ entry.result }}</p>
              </div>
              <figure v-if="entry.screenshot" class="journal-screenshot">
                <button
                  type="button"
                  class="journal-screenshot__trigger"
                  :aria-label="`View larger: ${entry.screenshot.alt}`"
                  @click="openScreenshot = entry.screenshot"
                >
                  <img :src="entry.screenshot.src" :alt="entry.screenshot.alt" loading="lazy" />
                </button>
                <figcaption>{{ entry.screenshot.caption }}</figcaption>
              </figure>
            </div>
          </article>
        </div>
        <p v-if="journalEntries.length > 5" class="journal-scroll-note">
          Scroll for older entries <span aria-hidden="true">↓</span> / {{ journalEntries.length - 5 }} more
        </p>
      </section>

      <Teleport to="body"
        ><div
          v-if="openScreenshot"
          class="screenshot-lightbox"
          role="presentation"
          @click.self="closeScreenshot"
          @keydown.esc="closeScreenshot"
        >
          <div
            class="screenshot-lightbox__dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Expanded progress screenshot"
          >
            <button
              type="button"
              class="screenshot-lightbox__close"
              aria-label="Close expanded screenshot"
              @click="closeScreenshot"
            >
              Close</button
            ><img :src="openScreenshot.src" :alt="openScreenshot.alt" />
            <p>{{ openScreenshot.caption }}</p>
          </div>
        </div></Teleport
      >

      <footer id="contact" data-section class="contact-channel">
        <div class="section-index"><span>CH. 05</span><span>Open channel</span></div>
        <div class="contact-heading">
          <p class="console-kicker">Signal received / next step</p>
          <h2>
            Have a<br /><em>problem<br />?</em>
          </h2>
          <p>For a project, internship, collaboration, or simply a conversation about how software gets made.</p>
        </div>
        <div class="contact-links">
          <a
            v-for="link in socialLinks"
            :key="link.label"
            :href="link.href"
            :target="link.external ? '_blank' : undefined"
            :rel="link.external ? 'noreferrer' : undefined"
            ><span>{{ link.label }}</span
            ><small>Open channel</small></a
          >
        </div>
        <div class="contact-footer">
          <span>DVDB / SYS</span><span>Built with Vue, TypeScript, and intent.</span><a href="#top">Return to top</a>
        </div>
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { aboutData } from '../data/about'
import { workLogEntries } from '../data/journal'
import { socialLinks } from '../config/site'
import { fetchActivity } from '../services/activity'
import { fetchProjects } from '../services/projects'
import type { GitCommit, WorkLogScreenshot } from '../types/journal'
import type { Project } from '../types/project'

const channels = [
  { id: 'work', label: 'Work', code: '01' },
  { id: 'about', label: 'Profile', code: '02' },
  { id: 'stack', label: 'Stack', code: '03' },
  { id: 'journal', label: 'Journal', code: '04' },
  { id: 'contact', label: 'Contact', code: '05' },
]
const skillGroups = {
  Languages: ['Java', 'PHP', 'C#', 'JavaScript', 'TypeScript'],
  Frameworks: ['Spring Boot', 'Vue.js', 'Laravel'],
  Systems: ['SQL', 'REST APIs', 'Git', 'Docker', 'CI/CD'],
  Curiosity: ['AI experiments', 'Architecture', 'Integrations'],
}
const activeChannel = ref('work')
const openProject = ref('portfolio-workspace')
const openEntry = ref(workLogEntries[0]?.id ?? '')
const openScreenshot = ref<WorkLogScreenshot | null>(null)
const profileImage = '/images/profile/profile.jpg'
const projects = ref<Project[]>([])
const activity = ref<{ commits: GitCommit[]; errors: string[] }>({ commits: [], errors: [] })
const projectsLoading = ref(true)
const projectErrors = ref<string[]>([])
const journalEntries = computed(() => [...workLogEntries].sort((a, b) => Date.parse(b.date) - Date.parse(a.date)))
const activityLabel = computed(() => (activity.value.commits.length ? 'SIGNAL LOCKED' : 'SIGNAL IDLE'))
const signalBars = computed(() => {
  const buckets = Array.from({ length: 18 }, () => 0)
  const now = Date.now()
  activity.value.commits.forEach((commit) => {
    const weeksAgo = Math.floor((now - Date.parse(commit.date)) / (1000 * 60 * 60 * 24 * 7))
    const bucket = Math.max(0, Math.min(17, 17 - weeksAgo))
    buckets[bucket] += 1
  })
  const peak = Math.max(...buckets, 1)
  return buckets.map((value) => (value ? 18 + (value / peak) * 82 : 8))
})
const projectRows = computed(() =>
  projects.value.slice(0, 6).map((project) => ({
    id: project.id,
    name: project.name,
    label: project.private ? 'Private School Project' : `${project.source} / ${project.language ?? 'Repository'}`,
    description: project.description || 'Repository description unavailable.',
    technologies: project.topics.length ? project.topics : [project.language ?? 'Software engineering'],
    url: project.url,
    updatedAt: project.updatedAt,
    private: project.private,
    privateNote: project.privateNote,
  })),
)
function toggleProject(id: string): void {
  openProject.value = openProject.value === id ? '' : id
}
function formatDate(date: string): string {
  return new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(date))
}

function showProfilePlaceholder(event: globalThis.Event): void {
  const image = event.currentTarget
  if (image instanceof globalThis.HTMLImageElement && !image.src.endsWith('/profile-placeholder.svg')) {
    image.src = '/images/profile/profile-placeholder.svg'
  }
}
function formatSprint(sprint: string): string {
  return sprint.replace(/-/g, ' / ').toUpperCase()
}
function closeScreenshot(): void {
  openScreenshot.value = null
}
onMounted(async () => {
  try {
    const [projectResult, activityResult] = await Promise.all([fetchProjects(), fetchActivity()])
    projects.value = projectResult.projects
    projectErrors.value = projectResult.errors
    activity.value = { commits: activityResult.commits, errors: activityResult.errors }
  } finally {
    projectsLoading.value = false
  }
  const observer = new globalThis.IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible?.target instanceof globalThis.HTMLElement && visible.target.id !== 'home')
        activeChannel.value = visible.target.id
    },
    { rootMargin: '-20% 0px -60% 0px', threshold: [0.1, 0.3, 0.6] },
  )
  globalThis.document.querySelectorAll('[data-section]').forEach((section) => observer.observe(section))
})
</script>
