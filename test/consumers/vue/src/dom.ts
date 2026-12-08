export function render(root: HTMLElement, title: string): void {
  const heading = document.createElement('h1')
  heading.innerText = title
  root.appendChild(heading)
}
