import { useEffect, useRef } from 'react'

const STEPS = [
  {
    title: 'Every request gets counted',
    text: 'Vittas counts requests before it decides which traces to keep, so your numbers stay right. Anything that failed or ran slow is always kept in full.',
  },
  {
    title: 'You see which deploy did it',
    text: 'Every route is compared before and after each deploy. When one gets slower or starts failing, you can see which version changed it.',
  },
  {
    title: 'One bug stays one issue',
    text: 'IDs, emails and quoted text are ignored when errors are compared, so the same bug does not fill up the whole list.',
  },
  {
    title: 'Your team gets a message',
    text: 'On Slack, Discord, Google Chat, by email or through your own webhook, within seconds when something new breaks. A few errors by chance wake up nobody, because a limit only alerts when Vittas is sure.',
  },
  {
    title: 'The logs are right there',
    text: 'Whatever your app logged is shown next to the step that logged it. You can also search all logs on their own.',
  },
  {
    title: 'AI can explain what went wrong',
    text: 'Connect a provider or run your own model. If a sentence has a number or a name that is not in the evidence, it is thrown out before you see it.',
  },
  {
    title: 'Claude or ChatGPT can look into it',
    text: 'Once you allow it, any assistant that supports MCP can read your issues, traces, logs and metrics. It can never change anything.',
  },
  {
    title: 'Anyone can open the link you share',
    text: 'A public link works without an account. Attributes and the names of people and machines are left out of it.',
  },
]

/** What the product does between a bad deploy and the fix, as the steps of a trace. */
export function After() {
  const list = useRef<HTMLOListElement>(null)
  // The bars grow when they come into the picture
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const seen = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue
          target.classList.add('grown')
          seen.unobserve(target)
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    for (const item of list.current!.children) {
      // What can be seen already must not disappear
      if (item.getBoundingClientRect().top < window.innerHeight) continue
      item.classList.add('grows')
      seen.observe(item)
    }
    return () => seen.disconnect()
  }, [])

  return (
    <section id="after" className="inner">
      <div className="head">
        <h2>A bad deploy goes out. Then what?</h2>
        <p>Here's what Vittas does from that moment until someone on your team can fix it.</p>
      </div>
      <ol className="chain" ref={list}>
        {STEPS.map(({ title, text }) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
