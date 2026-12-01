import { Tag, Typography } from 'antd'
import { ColorTag, ContentEditor, type Field } from './ContentEditor'

/*
 * The three content screens. Each one just lists its fields;
 * ContentEditor does the rest. The allowed values match the API's rules.
 */
const colors = ['lime', 'orange', 'navy', 'blue', 'yellow']
const icons = [
  'online-learning', 'team', 'idea', 'mindset', 'community', 'partnership', 'video-lesson',
  'email', 'global', 'chat', 'join', 'lightbulb', 'secure', 'network',
]

const slugHelp = 'A short id with no spaces, e.g. "english-club". Used in links.'

const programFields: Field[] = [
  { name: 'title', label: 'Title', required: true },
  { name: 'slug', label: 'Short id', required: true, help: slugHelp },
  { name: 'category', label: 'Category', type: 'select', options: ['Study', 'Mentoring', 'Courses'], required: true },
  { name: 'summary', label: 'Description', type: 'textarea', required: true },
  { name: 'schedule', label: 'When', placeholder: 'e.g. Every Tuesday, 18:00' },
  { name: 'audience', label: 'For', placeholder: 'e.g. High-school students' },
  { name: 'color', label: 'Colour', type: 'select', options: colors, required: true },
  { name: 'icon', label: 'Icon', type: 'select', options: icons, required: true },
  { name: 'coming_soon', label: 'Show as “Coming soon”', type: 'switch' },
  { name: 'website_label', label: 'Link text (optional)', placeholder: 'e.g. Visit digitalschool.com.mk' },
  { name: 'website_url', label: 'Link address (optional)', type: 'url', placeholder: 'https://…' },
]

export function ProgramsAdminPage() {
  return (
    <ContentEditor
      title="Programs"
      intro="The cards on the Programs page. Switch one off to hide it without deleting it."
      endpoint="/admin/programs"
      itemName="program"
      titleField="title"
      fields={programFields}
      defaults={{ category: 'Study', color: 'blue', icon: 'online-learning', coming_soon: false }}
      describe={(row) => (
        <>
          <ColorTag color={String(row.color)}>{String(row.category)}</ColorTag>
          {row.coming_soon ? <Tag color="orange">Coming soon</Tag> : null}
        </>
      )}
    />
  )
}

const initiativeFields: Field[] = [
  { name: 'title', label: 'Title', required: true },
  { name: 'slug', label: 'Short id', required: true, help: slugHelp },
  { name: 'by', label: 'Run by', placeholder: 'e.g. Youth from the Peace Camp' },
  { name: 'summary', label: 'Description', type: 'textarea', required: true },
  { name: 'when_label', label: 'When', placeholder: 'e.g. Saturday, 5 December 2026 · 18:00' },
  { name: 'link', label: 'Details page', placeholder: '/cultural-night or https://…', help: 'A page on this site (starting with /) or a full web address. Leave empty if there is none.' },
  { name: 'color', label: 'Colour', type: 'select', options: colors, required: true },
]

export function InitiativesAdminPage() {
  return (
    <ContentEditor
      title="Youth initiatives"
      intro="Shown on the Initiatives page and in the website menu."
      endpoint="/admin/initiatives"
      itemName="initiative"
      titleField="title"
      fields={initiativeFields}
      defaults={{ color: 'blue' }}
      describe={(row) => <Typography.Text type="secondary">{String(row.when_label ?? '')}</Typography.Text>}
    />
  )
}

const faqFields: Field[] = [
  { name: 'question', label: 'Question', required: true },
  { name: 'answer', label: 'Answer', type: 'textarea', required: true },
]

export function FaqAdminPage() {
  return (
    <ContentEditor
      title="FAQ"
      intro="The “Good to know” questions on the home page."
      endpoint="/admin/faqs"
      itemName="question"
      titleField="question"
      fields={faqFields}
    />
  )
}
