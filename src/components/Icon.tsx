import type { IconName } from '../content/site'

/*
 * Brand icons from the brandbook (p.25). Each file in src/assets/icons
 * becomes available by its filename, e.g. <Icon name="team" />.
 *
 * import.meta.glob is a Vite feature: it finds all matching files at build
 * time and gives us their URLs, so adding a new icon is just dropping in a file
 * (and adding its name to the IconName type in content/site.ts).
 */
const files = import.meta.glob<string>('../assets/icons/*.svg', {
  eager: true,
  import: 'default',
})

const icons: Record<string, string> = {}
for (const [path, url] of Object.entries(files)) {
  const name = path.split('/').pop()!.replace('.svg', '')
  icons[name] = url
}

interface IconProps {
  name: IconName
  size?: number
  className?: string
}

export function Icon({ name, size = 56, className }: IconProps) {
  // alt="" because icons here are decorative; the text next to them carries the meaning.
  return <img src={icons[name]} alt="" width={size} height={size} className={className} />
}
