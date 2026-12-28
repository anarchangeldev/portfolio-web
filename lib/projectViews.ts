/**
 * Looks of the page with all projects; the first one is the default. The markup is the same for all of them, a look is only
 * CSS under `html[data-projects='<id>']`. A new one needs an entry here, a label in `ui.all.views` and its CSS.
 */
export const projectViews = ['bands', 'list'] as const;
export type ProjectView = (typeof projectViews)[number];

export const VIEW_KEY = 'projects-view';

/** Runs in the page before it is drawn, so the remembered look is there from the first frame. */
export const restoreView = `try{var v=localStorage.getItem('${VIEW_KEY}');if(${JSON.stringify(projectViews)}.includes(v))document.documentElement.dataset.projects=v}catch(e){}`;
