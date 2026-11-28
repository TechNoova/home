/** Reads the value of the input, select or textarea that fired the event. */
export const inputValue = (event: Event): string => (event.currentTarget as HTMLInputElement).value
