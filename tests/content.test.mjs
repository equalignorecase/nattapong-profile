import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { profileData } from '../src/data/profile.ts';
import { splitClusters, weightAt } from '../src/scripts/name-wave.ts';

const projectDir = new URL('../src/content/projects/', import.meta.url);
const projects = readdirSync(projectDir)
  .filter((name) => name.endsWith('.md'))
  .map((name) => {
    const frontmatter = readFileSync(new URL(name, projectDir), 'utf8').split('---')[1];
    const techBlock = frontmatter.match(/techStack:\n((?:\s+- .*\n)+)/)?.[1] ?? '';
    return {
      id: name.replace('.md', ''),
      featured: /^featured: true$/m.test(frontmatter),
      cover: frontmatter.match(/^cover: "(.+)"$/m)?.[1],
      coverAlt: /^coverAlt: ".+"$/m.test(frontmatter),
      mainTech: [...(frontmatter.match(/mainTech:\n((?:\s+- .*\n)+)/)?.[1] ?? '').matchAll(/- "(.+)"/g)].map((match) => match[1]),
      tech: [...techBlock.matchAll(/- "(.+)"/g)].map((match) => match[1]),
    };
  });
const featured = projects.filter((project) => project.featured);

test('home page skills are unique, fill whole rows and each have a logo of their own', () => {
  const icons = readFileSync(new URL('../src/components/TechIcon.astro', import.meta.url), 'utf8');
  const keys = [...icons.matchAll(/if \(k\.includes\('([^']+)'\)/g)].map((match) => match[1]);
  const skills = profileData.skills.flatMap((group) => group.items);
  assert.equal(new Set(skills).size, skills.length);
  for (const group of profileData.skills) assert.equal(group.items.length % 4, 0, group.category);
  for (const skill of skills) assert.ok(keys.some((key) => skill.toLowerCase().includes(key)), `${skill} has no logo`);
});

test('every main technology of a featured project is listed on the home page', () => {
  const skills = profileData.skills.flatMap((group) => group.items);
  for (const tech of featured.flatMap((project) => project.mainTech)) {
    if (tech === 'discord.py') continue; // A Python library, shown on its own project only.
    assert.ok(skills.includes(tech), tech);
  }
});

test('the three logos on each project row come from its own tech stack', () => {
  for (const project of featured) {
    assert.equal(project.mainTech.length, 3, project.id);
    for (const tech of project.mainTech) assert.ok(project.tech.includes(tech), `${project.id}: ${tech}`);
  }
});

test('featured projects each have a cover file and alt text', () => {
  assert.equal(featured.length, 4);
  for (const project of featured) {
    assert.ok(project.cover, `${project.id} has no cover`);
    assert.ok(existsSync(new URL(project.cover, projectDir)), `${project.id} cover is missing`);
    assert.ok(project.coverAlt, `${project.id} has no coverAlt`);
  }
});

test('every award names a skill its own certificate description mentions', () => {
  const awards = profileData.certificates.filter((cert) => cert.category === 'award');
  assert.equal(awards.length, 5);
  for (const award of awards) {
    assert.ok(award.skill && award.description.includes(award.skill), award.title);
  }
});

test('certificate images exist and the national award comes first', () => {
  for (const cert of profileData.certificates) {
    assert.ok(existsSync(new URL(`../src/assets/certificates/${cert.image}`, import.meta.url)), cert.image);
  }
  assert.match(profileData.certificates[0].title, /ระดับชาติ/);
});

test('education entries carry the degree and GPAX the home page prints', () => {
  const studies = profileData.education.filter((item) => item.category === 'education');
  assert.ok(studies.length > 0);
  for (const study of studies) assert.ok(study.degree && study.gpax, study.period);
});

test('sitemap lists the home page and every project page', () => {
  const sitemap = readFileSync(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
  for (const project of featured) assert.ok(sitemap.includes(`/projects/${project.id}/`), project.id);
});

test('the animated name keeps Thai marks with their consonants', () => {
  const clusters = splitClusters('นัฐพงษ์ นาคอ่วม');
  assert.equal(clusters.join(''), 'นัฐพงษ์ นาคอ่วม');
  for (const cluster of clusters) assert.doesNotMatch(cluster, /^\p{M}/u);
  assert.equal(weightAt(0, 100), 140);
  assert.equal(weightAt(100, 100), 600);
  assert.equal(weightAt(-500, 100), 600);
});
