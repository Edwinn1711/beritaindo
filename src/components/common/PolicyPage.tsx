import { PageTitle } from '@/components/common/PageTitle'

export function PolicyPage({ title, paragraphs }: { title: string; paragraphs: string[] }) {
  return (
    <div className="container-page py-12 lg:py-18">
      <PageTitle title={title} />
      <h1 className="text-hero text-ink">{title}</h1>
      <div className="mt-6 max-w-3xl space-y-4 leading-[1.625] text-body">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </div>
  )
}
