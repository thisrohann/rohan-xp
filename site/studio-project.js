import resume from './lib/resume-data.js';

const id = new URLSearchParams(location.search).get('id');
const projects = { ira: resume.projects[0], medihub: resume.projects[1] };
const project = Object.hasOwn(projects, id) ? projects[id] : null;
const host = document.querySelector('#case');
function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}
host.replaceChildren();
if (!project) {
  host.append(element('p', 'Project archive', 'case-title'), element('h2', 'Project not found'));
} else {
  document.title = project.title + ' | Rohan Yadav';
  const content = element('article', null, 'case-content');
  const image = element('img', null, 'case-cover');
  image.src = '/room/' + id + '-cover.svg';
  image.alt = project.title.split(':')[0] + ' project cover';
  content.append(element('h1', project.title.split(':')[0]), element('p', project.title.split(': ')[1]),
    image, element('h2', 'Project details'), element('p', project.org, 'case-role'));
  const list = element('ul');
  for (const bullet of project.bullets) list.append(element('li', bullet));
  content.append(list);
  host.append(element('p', 'Project archive · Technical', 'case-title'), content);
}
const back = element('a', '← My Projects', 'retro-button');
back.href = '/?desktop=1&open=projects';
back.target = '_top';
host.append(back);
