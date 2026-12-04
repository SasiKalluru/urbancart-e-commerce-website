import Image from 'next/image'

export function AuthShell({
  title,
  subtitle,
  image,
  imageAlt,
  children,
}: {
  title: string
  subtitle: string
  image: string
  imageAlt: string
  children: React.ReactNode
}) {
  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-2 md:px-6 md:py-16">
      <div className="relative hidden min-h-[36rem] overflow-hidden rounded-3xl bg-muted md:block">
        <Image src={image} alt={imageAlt} fill sizes="50vw" className="object-cover" />
      </div>
      <div className="flex items-center justify-center">
        <div className="flex w-full max-w-sm flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h1 className="font-serif text-5xl leading-none">{title}</h1>
            <p className="text-sm leading-relaxed text-muted-foreground">{subtitle}</p>
          </div>
          {children}
        </div>
      </div>
    </div>
  )
}
