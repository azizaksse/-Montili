/** True when the visitor's device asks for less movement. Adding ?motion=full to the address shows everything anyway. */
export const isStill = () => typeof document !== 'undefined' && document.documentElement.classList.contains('still');
