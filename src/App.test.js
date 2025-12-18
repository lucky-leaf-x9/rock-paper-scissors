import { render, screen, waitFor } from '@testing-library/react';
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

  test('shows rules modal when showRules is called', async () => {
    render(<App />);
    
    const showRulesButton = screen.getByTestId('show-rules-button');
    userEvent.click(showRulesButton);
    
    await waitFor(() => {
      const rulesModal = screen.getByTestId('rules-modal');
      expect(rulesModal).toBeInTheDocument();
    });
  });

  test('hides rules modal when hideRules is called', async () => {
    render(<App />);
    
    // Show rules modal first
    const showRulesButton = screen.getByTestId('show-rules-button');
    userEvent.click(showRulesButton);
    
    await waitFor(() => {
      const rulesModal = screen.getByTestId('rules-modal');
      expect(rulesModal).toBeInTheDocument();
    });
    
    // Hide rules modal
    const hideRulesButton = screen.getByTestId('hide-rules-button');
    userEvent.click(hideRulesButton);
    
    await waitFor(() => {
      const rulesModal = screen.queryByTestId('rules-modal');
      expect(rulesModal).not.toBeInTheDocument();
    });
  });

  test('updates score when updateScore is called with positive value', async () => {
    render(<App />);
    
    const winButton = screen.getByTestId('update-score-win');
    userEvent.click(winButton);
    
    await waitFor(() => {
      const scoreValue = screen.getByText('1');
      expect(scoreValue).toBeInTheDocument();
    });
  });

  test('updates score when updateScore is called with negative value', async () => {
    render(<App />);
    
    // First add some score
    const winButton = screen.getByTestId('update-score-win');
    userEvent.click(winButton);
    
    await waitFor(() => {
      expect(screen.getByText('1')).toBeInTheDocument();
    });
    
    // Then lose
    const loseButton = screen.getByTestId('update-score-lose');
    userEvent.click(loseButton);
    
    await waitFor(() => {
      const scoreValue = screen.getByText('0');
      expect(scoreValue).toBeInTheDocument();
    });
  });

  test('score remains unchanged when updateScore is called with 0', async () => {
    render(<App />);
    
    const tieButton = screen.getByTestId('update-score-tie');
    userEvent.click(tieButton);
    
    await waitFor(() => {
      const scoreValue = screen.getByText('0');
      expect(scoreValue).toBeInTheDocument();
    });
  });

  test('score accumulates correctly with multiple updates', async () => {
    render(<App />);
    
    // Win twice
    const winButton = screen.getByTestId('update-score-win');
    userEvent.click(winButton);
    
    await waitFor(() => {
      expect(screen.getByText('1')).toBeInTheDocument();
    });
    
    userEvent.click(winButton);
    
    await waitFor(() => {
      const scoreValue = screen.getByText('2');
      expect(scoreValue).toBeInTheDocument();
    });
  });

  test('step state can be updated by Game component', async () => {
    render(<App />);
    
    const setStepFalseButton = screen.getByTestId('set-step-false');
    userEvent.click(setStepFalseButton);
    
    await waitFor(() => {
      const stepIndicator = screen.getByTestId('step');
      expect(stepIndicator).toHaveTextContent('false');
    });
  });
});
