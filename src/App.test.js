import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

// Mock child components
jest.mock('./components/Game', () => {
  return function MockGame({ step, setStep, updateScore }) {
    return (
      <div data-testid="game-component">
        <div data-testid="step">{step ? 'true' : 'false'}</div>
        <button 
          onClick={() => setStep(false)}
          data-testid="set-step-false"
        >
          Set Step False
        </button>
        <button 
          onClick={() => updateScore(1)}
          data-testid="update-score-win"
        >
          Win
        </button>
        <button 
          onClick={() => updateScore(-1)}
          data-testid="update-score-lose"
        >
          Lose
        </button>
        <button 
          onClick={() => updateScore(0)}
          data-testid="update-score-tie"
        >
          Tie
        </button>
      </div>
    );
  };
});

jest.mock('./components/Footer', () => {
  return function MockFooter({ showRules }) {
    return (
      <footer data-testid="footer-component">
        <button onClick={showRules} data-testid="show-rules-button">
          RULES
        </button>
      </footer>
    );
  };
});

jest.mock('./components/RulesModal', () => {
  return function MockRulesModal({ rulesDisplay, hideRules }) {
    if (!rulesDisplay) return null;
    return (
      <div data-testid="rules-modal">
        <button onClick={hideRules} data-testid="hide-rules-button">
          Close
        </button>
      </div>
    );
  };
});

describe('App Component', () => {
  beforeEach(() => {
    // Create portal root if it doesn't exist
    const portalRoot = document.getElementById('portal');
    if (!portalRoot) {
      const div = document.createElement('div');
      div.id = 'portal';
      document.body.appendChild(div);
    }
  });

  afterEach(() => {
    // Clean up portal root
    const portalRoot = document.getElementById('portal');
    if (portalRoot) {
      portalRoot.innerHTML = '';
    }
  });

  test('renders app header with title and score', () => {
    render(<App />);
    
    const title = screen.getByText('ROCK PAPER SCISSORS');
    expect(title).toBeInTheDocument();
    
    const scoreLabel = screen.getByText('SCORE');
    expect(scoreLabel).toBeInTheDocument();
    
    const scoreValue = screen.getByText('0');
    expect(scoreValue).toBeInTheDocument();
    expect(scoreValue).toHaveClass('score-value');
  });

  test('renders Game component', () => {
    render(<App />);
    
    const gameComponent = screen.getByTestId('game-component');
    expect(gameComponent).toBeInTheDocument();
  });

  test('renders Footer component', () => {
    render(<App />);
    
    const footerComponent = screen.getByTestId('footer-component');
    expect(footerComponent).toBeInTheDocument();
  });

  test('initial score is 0', () => {
    render(<App />);
    
    const scoreValue = screen.getByText('0');
    expect(scoreValue).toBeInTheDocument();
  });

  test('rules modal is hidden initially', () => {
    render(<App />);
    
    const rulesModal = screen.queryByTestId('rules-modal');
    expect(rulesModal).not.toBeInTheDocument();
  });

    test('initial step state is true', () => {
    render(<App />);
    
    const stepIndicator = screen.getByTestId('step');
    expect(stepIndicator).toHaveTextContent('true');
  });
});
