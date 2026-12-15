import { book } from '@/content'

// Builds the public Calendly URL with the three answers in a1, a2 and a3, so
// the embedded calendar can still prefill the custom questions when it is used
// instead of the API.
export function buildCalendlyUrl(answers: Record<string, string>) {
  const url = new URL(book.calendar.url)
  book.qualifier.questions.forEach((question, index) => {
    const answer = answers[question.id]
    if (answer) url.searchParams.set(`a${index + 1}`, answer)
  })
  url.searchParams.set('hide_gdpr_banner', '1')
  url.searchParams.set('primary_color', 'ff7a45')
  return url.toString()
}
