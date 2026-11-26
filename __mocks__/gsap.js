const mockGsap = {
  registerPlugin: jest.fn(),
  set: jest.fn(),
  to: jest.fn(),
  fromTo: jest.fn(),
  timeline: jest.fn(() => ({
    to: jest.fn().mockReturnThis(),
    fromTo: jest.fn().mockReturnThis(),
  })),
}

const ScrollTrigger = {
  create: jest.fn(() => ({ kill: jest.fn() })),
  refresh: jest.fn(),
  getAll: jest.fn(() => []),
}

module.exports = {
  __esModule: true,
  default: mockGsap,
  ScrollTrigger,
}
