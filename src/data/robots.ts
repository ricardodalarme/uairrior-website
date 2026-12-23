import type { CollectionEntry } from 'astro:content';

/** One page per robot that has one, linked to its neighbours in list order. */
export function robotPaths(robots: CollectionEntry<'robots'>[]) {
  const pages = robots.filter((robot) => robot.data.hasPage).sort((a, b) => a.data.order - b.data.order);
  return pages.map((robot, index) => ({
    params: { id: robot.id },
    props: { robot, previous: pages.at(index - 1)!, next: pages[(index + 1) % pages.length]! },
  }));
}
