import { useEffect, useState } from 'react'
import { Brand } from '../../components/Brand'
import { Icon } from '../../components/Icon'
import { stories } from './content'

export function StoryPanel() {
  const [slide, setSlide] = useState(0)
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [hovered, setHovered] = useState(false)
  const [failed, setFailed] = useState<string[]>([])
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setPaused(query.matches)
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])
  useEffect(() => {
    if (paused || hovered) return
    const timer = window.setTimeout(() => setSlide((slide + 1) % stories.length), 8500)
    return () => window.clearTimeout(timer)
  }, [slide, paused, hovered])

  return (
    <section aria-label="Explore the Trailhead stories" aria-roledescription="carousel" className="relative isolate flex min-h-[440px] flex-col justify-between overflow-hidden rounded-[24px] bg-[#2a4238] p-6 text-white sm:min-h-[500px] sm:p-9 lg:min-h-[calc(100svh-48px)] lg:p-10 xl:p-12" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      {stories.map((story, index) => !failed.includes(story.image) && <img key={story.image} src={`${import.meta.env.BASE_URL}images/${story.image}.webp`} alt="" onError={() => setFailed((items) => [...items, story.image])} className={`absolute inset-0 -z-20 size-full object-cover transition-opacity duration-1000 ${index === slide ? 'opacity-100' : 'opacity-0'}`} style={{ objectPosition: story.position }}/>)}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(14,24,20,.56)_0%,transparent_32%,rgba(12,22,16,.06)_44%,rgba(10,20,15,.78)_78%,rgba(10,20,15,.94)_100%)]"/>
      <div className="self-start"><Brand/></div>
      <div className="mt-22">
        <div className="relative grid" aria-live={paused ? 'polite' : 'off'}>
          {stories.map((story, index) => (
            <div key={story.image} aria-hidden={index !== slide} className={`col-start-1 row-start-1 self-end transition-opacity duration-700 ${index === slide ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
              <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-[#15261dd4] px-3 py-1.5 text-xs font-semibold leading-4 tracking-wide"><Icon name="pin" size={14}/>{story.location}</div>
              <h2 className="font-display text-[clamp(2.9rem,5.3vw,5.3rem)] leading-[.96] tracking-[-.06em]">{story.title}<br/><em className="font-normal text-[#ddeaaf]">{story.emphasis}</em></h2>
              <p className="mt-5 max-w-[350px] text-[15px] leading-relaxed text-[#e1e7df] sm:text-base">{story.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-between border-t border-white/25 pt-3 sm:mt-7">
          <div className="flex items-center gap-0.5" aria-label="Choose a story">
            {stories.map((story, index) => (
              <button key={story.image} type="button" aria-label={`Story ${index + 1}: ${story.location}`} aria-current={index === slide ? 'true' : undefined} onClick={() => setSlide(index)} className="grid h-11 min-w-11 cursor-pointer place-items-center rounded-full"><span className={`h-[3px] rounded-full transition-all ${index === slide ? 'w-8 bg-[#ddeaaf]' : 'w-5 bg-white/55 hover:bg-white'}`}/></button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm tabular-nums text-[#e1e7df]">0{slide + 1} / 0{stories.length}</span>
            <button type="button" aria-label={paused ? 'Play slideshow' : 'Pause slideshow'} onClick={() => setPaused(!paused)} className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/35 hover:bg-white/15"><Icon name={paused ? 'play' : 'pause'} size={16}/></button>
          </div>
        </div>
      </div>
    </section>
  )
}
