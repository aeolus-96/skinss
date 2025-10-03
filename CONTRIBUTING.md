# Contributing to SkinCeuticals E-commerce Platform

Thank you for your interest in contributing to our SkinCeuticals e-commerce platform! This document provides guidelines for contributing to the project.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/yourusername/skinceuticals-ecommerce.git`
3. Install dependencies: `npm install`
4. Set up environment variables (see README.md)
5. Start development servers: `npm run dev`

## Development Workflow

### Frontend Development
- The frontend is built with Next.js 14 and React
- Use TypeScript for all new components
- Follow the existing component structure in `/components`
- Use Tailwind CSS for styling
- Test your changes in both light and dark modes

### Backend Development
- The backend uses Express.js with MongoDB
- Follow RESTful API conventions
- Add proper error handling and validation
- Update API documentation for new endpoints
- Test all endpoints with proper authentication

## Code Style

- Use TypeScript for type safety
- Follow the existing code formatting
- Use meaningful variable and function names
- Add comments for complex logic
- Keep components small and focused

## Testing

- Test all new features thoroughly
- Ensure responsive design works on mobile devices
- Test authentication flows
- Verify admin panel functionality

## Pull Request Process

1. Create a feature branch: `git checkout -b feature/your-feature-name`
2. Make your changes and commit them
3. Push to your fork: `git push origin feature/your-feature-name`
4. Create a pull request with a clear description
5. Wait for code review and address any feedback

## Issues

- Use the issue tracker for bug reports and feature requests
- Provide detailed information about the problem
- Include steps to reproduce for bugs
- Use appropriate labels

## Questions?

If you have questions about contributing, please open an issue or contact the maintainers.
