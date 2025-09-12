export const THEMES = {
  LIGHT: 'light',
  DARK: 'dark'
};

export const COLORS = {
  BLUE: 'blue',
  GREEN: 'green',
  PURPLE: 'purple',
  ORANGE: 'orange',
  RED: 'red',
  YELLOW: 'yellow'
};

export const CONCEPTS = [
  {
    id: 'context',
    title: 'Context API',
    description: 'Global state management without prop drilling',
    color: COLORS.BLUE,
    difficulty: 'intermediate'
  },
  {
    id: 'hooks',
    title: 'Custom Hooks',
    description: 'Extract and reuse stateful logic',
    color: COLORS.GREEN,
    difficulty: 'intermediate'
  },
  {
    id: 'performance',
    title: 'Performance Optimization',
    description: 'Memoization and optimization techniques',
    color: COLORS.PURPLE,
    difficulty: 'advanced'
  },
  {
    id: 'state',
    title: 'State Management',
    description: 'Modern state management solutions',
    color: COLORS.ORANGE,
    difficulty: 'intermediate'
  },
  {
    id: 'forms',
    title: 'Forms & Validation',
    description: 'Form handling and validation patterns',
    color: COLORS.YELLOW,
    difficulty: 'beginner'
  },
  {
    id: 'animations',
    title: 'Animations',
    description: 'CSS and JavaScript animations',
    color: COLORS.PURPLE,
    difficulty: 'intermediate'
  },
  {
    id: 'testing',
    title: 'Testing',
    description: 'Unit and integration testing',
    color: COLORS.GREEN,
    difficulty: 'advanced'
  },
  {
    id: 'errors',
    title: 'Error Boundaries',
    description: 'Error handling and portals',
    color: COLORS.RED,
    difficulty: 'intermediate'
  }
];

export const API_ENDPOINTS = {
  USERS: '/api/users',
  TODOS: '/api/todos',
  POSTS: '/api/posts'
};
