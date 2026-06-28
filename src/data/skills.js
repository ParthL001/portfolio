// ──────────────────────────────────────────────────────────
// SKILLS DATA
// Each skill: { name, icon (react-icons import name), color }
// For concepts with no dedicated icon, icon is null.
// ──────────────────────────────────────────────────────────

export const skillCategories = [
  {
    id: 'programming',
    label: 'Programming',
    accent: '#2563EB',
    skills: [
      { name: 'C',           iconPkg: 'si', iconName: 'SiC',          color: '#A8B9CC' },
      { name: 'C++',         iconPkg: 'si', iconName: 'SiCplusplus',   color: '#00599C' },
      { name: 'Python',      iconPkg: 'si', iconName: 'SiPython',      color: '#3776AB' },
      { name: 'JavaScript',  iconPkg: 'si', iconName: 'SiJavascript',  color: '#F7DF1E' },
      { name: 'SQL',         iconPkg: 'si', iconName: 'SiMysql',       color: '#4479A1' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    accent: '#06B6D4',
    skills: [
      { name: 'HTML5',       iconPkg: 'si', iconName: 'SiHtml5',       color: '#E34F26' },
      { name: 'CSS3',        iconPkg: 'si', iconName: 'SiCss3',        color: '#1572B6' },
      { name: 'Bootstrap',   iconPkg: 'si', iconName: 'SiBootstrap',   color: '#7952B3' },
      { name: 'Tailwind',    iconPkg: 'si', iconName: 'SiTailwindcss', color: '#06B6D4' },
      { name: 'React',       iconPkg: 'si', iconName: 'SiReact',       color: '#61DAFB' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    accent: '#10B981',
    skills: [
      { name: 'Flask',       iconPkg: 'si', iconName: 'SiFlask',       color: '#FFFFFF' },
      { name: 'Node.js',     iconPkg: 'si', iconName: 'SiNodedotjs',   color: '#339933' },
      { name: 'Express',     iconPkg: 'si', iconName: 'SiExpress',     color: '#FFFFFF' },
    ],
  },
  {
    id: 'database',
    label: 'Database',
    accent: '#F59E0B',
    skills: [
      { name: 'MySQL',       iconPkg: 'si', iconName: 'SiMysql',       color: '#4479A1' },
    ],
  },
  {
    id: 'concepts',
    label: 'Concepts & Theory',
    accent: '#8B5CF6',
    skills: [
      { name: 'Data Structures & Algorithms', iconPkg: 'tb', iconName: 'TbBinaryTree',   color: '#8B5CF6' },
      { name: 'Object-Oriented Programming',  iconPkg: 'hi', iconName: 'HiCube',         color: '#8B5CF6' },
      { name: 'DBMS',                         iconPkg: 'tb', iconName: 'TbDatabase',      color: '#8B5CF6' },
      { name: 'Computer Networks',            iconPkg: 'tb', iconName: 'TbNetwork',       color: '#8B5CF6' },
      { name: 'Computer Graphics',            iconPkg: 'tb', iconName: 'TbBrush',         color: '#8B5CF6' },
      { name: 'MVC Architecture',             iconPkg: 'tb', iconName: 'TbLayout',        color: '#8B5CF6' },
      { name: 'REST APIs',                    iconPkg: 'tb', iconName: 'TbApi',           color: '#8B5CF6' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    accent: '#EC4899',
    skills: [
      { name: 'Git',         iconPkg: 'si', iconName: 'SiGit',         color: '#F05032' },
      { name: 'GitHub',      iconPkg: 'si', iconName: 'SiGithub',      color: '#FFFFFF' },
      { name: 'VS Code',     iconPkg: 'si', iconName: 'SiVisualstudiocode', color: '#007ACC' },
      { name: 'Vite',        iconPkg: 'si', iconName: 'SiVite',        color: '#646CFF' },
      { name: 'MATLAB',      iconPkg: 'si', iconName: 'SiMatlabR',     color: '#D95319' },
    ],
  },
]
