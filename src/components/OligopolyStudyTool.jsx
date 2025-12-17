import React, { useState, useRef, useEffect } from 'react';
import { BookOpen, MessageSquare, Video, Brain, Send, Loader2, Play, CheckCircle, XCircle } from 'lucide-react';

const OligopolyStudyTool = () => {
  const [activeTab, setActiveTab] = useState('chat');
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [videoSummary, setVideoSummary] = useState(null);
  const [loadingVideo, setLoadingVideo] = useState(false);
  const [quizScore, setQuizScore] = useState(null);
  const messagesEndRef = useRef(null);

  const oligopolyContent = `
# Oligopoly Market Structure - AQA Economics

## Key Characteristics
1. **Few Large Firms**: Market dominated by small number of large firms with significant market power
2. **High Concentration Ratio**: Top 5 firms typically have 60%+ market share
3. **High Barriers to Entry**: Significant startup costs, brand loyalty, economies of scale
4. **Interdependence**: Firms' decisions affect competitors' behavior
5. **Product Differentiation**: Firms use branding to distinguish products
6. **Non-Price Competition**: Focus on advertising, quality, branding over price wars

## Concentration Ratios
- Measure of market power held by top firms
- 5-firm ratio of ~60% indicates oligopoly
- Higher ratio = less competition
- Examples: UK supermarkets (Tesco, Asda, Sainsbury's, Morrisons, Aldi)

## Collusive vs Non-Collusive Behavior

### Collusive Oligopoly
- Firms cooperate to fix prices/restrict output
- **Overt Collusion**: Formal agreements (cartels) - ILLEGAL
- **Tacit Collusion**: Price leadership, price matching - legal but regulated
- Benefits: Higher profits, price stability
- Conditions: Few firms, similar costs, high entry barriers

### Non-Collusive Oligopoly
- Firms actively compete for market share
- Price wars may occur
- More likely with: Several firms, different costs, homogeneous products

## Game Theory & Prisoner's Dilemma
- Mathematical framework for strategic decision-making
- Dominant strategy: Least risky option
- Nash equilibrium: Both players choose dominant strategy
- Example: Two firms deciding to collude vs compete

## Kinked Demand Curve
- Explains price rigidity in oligopoly
- **Above current price**: Demand elastic (competitors don't follow price increase)
- **Below current price**: Demand inelastic (competitors match price decrease)
- Result: Firms prefer non-price competition

## Pricing Strategies
1. **Price Wars**: Repeated price cuts to gain market share
2. **Predatory Pricing**: Below-cost pricing to eliminate competitors (illegal)
3. **Limit Pricing**: Set prices low to discourage new entrants

## Real-World Examples
- **Supermarkets**: Tesco, Asda, Sainsbury's, Morrisons
- **Airlines**: High startup costs create barriers
- **Energy**: Big Six providers
- **Soft Drinks**: Coca-Cola vs Pepsi (duopoly)
- **Smartphones**: Apple, Samsung, Google

## Advantages
- Economies of scale → lower costs
- Innovation through R&D spending
- Product variety and quality
- Dynamic efficiency potential

## Disadvantages
- Higher prices than perfect competition
- Reduced consumer choice
- Potential for collusion/cartels
- Allocative inefficiency
- Barriers prevent new competition
`;

  // Pre-programmed Q&A responses
  const qaDatabase = {
    'kinked demand curve': {
      keywords: ['kinked', 'demand', 'curve', 'kink'],
      response: `**The Kinked Demand Curve Explained:**

The kinked demand curve model explains why prices tend to be rigid (sticky) in oligopolistic markets.

**Key Points:**
- The curve has a "kink" at the current market price
- **Above the kink** (price increases): Demand is ELASTIC because competitors won't follow your price rise, so you lose lots of customers
- **Below the kink** (price decreases): Demand is INELASTIC because competitors will match your price cut, so you don't gain many customers

**Why This Matters:**
Firms realize that:
- Raising prices = lose customers (bad)
- Lowering prices = start a price war (also bad)
- Result: Prices stay stable, firms compete on non-price factors instead

**Exam Tip:** Draw the kinked demand curve with a steeper slope below the kink and a flatter slope above it. Label the kink at price P* and explain the different elasticities on each side.`
    },
    'concentration ratio': {
      keywords: ['concentration', 'ratio', '5-firm', 'five firm', 'market share'],
      response: `**Concentration Ratios Explained:**

A concentration ratio measures the market share held by the largest firms in an industry.

**The 5-Firm Concentration Ratio:**
- Adds up the market share of the top 5 firms
- If the ratio is around 60% or higher, it indicates an oligopoly
- Higher ratio = less competition, more market power

**Example - UK Supermarkets:**
The top 5 supermarkets (Tesco, Sainsbury's, Asda, Morrisons, Aldi) control approximately 70% of the market - this is a clear oligopoly.

**Exam Tip:** Always explain what the number means! Don't just say "the concentration ratio is 65%" - say "the top 5 firms control 65% of the market, indicating high market concentration and limited competition."`
    },
    'collusion': {
      keywords: ['collusion', 'collude', 'cartel', 'price fixing', 'tacit', 'overt'],
      response: `**Collusion in Oligopolies:**

Collusion occurs when firms cooperate rather than compete, typically to fix prices or restrict output.

**Types of Collusion:**

1. **Overt Collusion (Cartels)**
   - Formal agreements between firms
   - ILLEGAL in most countries
   - Example: OPEC controls oil prices through production quotas

2. **Tacit Collusion**
   - Informal cooperation without explicit agreements
   - Legal but regulated
   - Example: Price leadership - smaller firms follow the dominant firm's pricing

**Why Firms Collude:**
- Higher profits through reduced competition
- Price stability
- Shared market power

**Why Collusion May Fail:**
- Firms have incentive to cheat (undercut agreed price)
- Prisoner's Dilemma - individual benefit vs. collective benefit
- Different cost structures make agreement difficult

**Exam Tip:** Use game theory/prisoner's dilemma to explain why collusion is unstable!`
    },
    'game theory': {
      keywords: ['game theory', 'prisoner', 'dilemma', 'nash', 'equilibrium', 'dominant strategy'],
      response: `**Game Theory in Oligopolies:**

Game theory is a mathematical framework for analyzing strategic decision-making when outcomes depend on the actions of multiple players.

**The Prisoner's Dilemma:**
Classic example showing why cooperation is difficult:
- Two firms can either collude (cooperate) or compete
- **Best collective outcome**: Both collude → high profits for both
- **Dominant strategy**: Both compete → lower profits but less risky
- **Nash Equilibrium**: Both firms compete (even though collusion would be better)

**Why This Matters:**
- Explains why cartels are unstable
- Shows that individual rationality ≠ collective rationality
- Firms often end up competing even when cooperation would benefit everyone

**Real Example:**
Two airlines deciding whether to keep prices high (collude) or cut prices (compete). Each fears the other will undercut them, so both end up cutting prices.

**Exam Tip:** Draw a payoff matrix showing the profits for each combination of strategies!`
    },
    'barriers to entry': {
      keywords: ['barrier', 'entry', 'barriers', 'startup', 'costs'],
      response: `**Barriers to Entry in Oligopolies:**

High barriers to entry protect existing oligopolistic firms from new competition.

**Main Barriers:**

1. **High Startup Costs**
   - Significant capital needed for factories, equipment, technology
   - Example: Aircraft manufacturing requires billions in investment

2. **Economies of Scale**
   - Existing large firms have lower average costs
   - New small entrants can't compete on price
   - Example: Supermarkets benefit from bulk buying discounts

3. **Brand Loyalty**
   - Established brands have customer trust
   - New entrants must spend heavily on marketing
   - Example: Coca-Cola vs. new soft drink brands

4. **Legal Barriers**
   - Patents, licenses, regulations
   - Example: Pharmaceutical companies protected by patents

5. **Access to Distribution Channels**
   - Existing firms control supply chains
   - Hard for new firms to get shelf space

**Exam Tip:** Always link barriers to WHY they prevent entry - e.g., "High startup costs create a barrier because new firms cannot raise sufficient capital to compete effectively."`
    },
    'non-price competition': {
      keywords: ['non-price', 'nonprice', 'advertising', 'branding', 'quality'],
      response: `**Non-Price Competition in Oligopolies:**

Oligopolistic firms prefer to compete through methods OTHER than price because of the kinked demand curve effect.

**Methods of Non-Price Competition:**

1. **Advertising & Marketing**
   - Heavy spending on brand awareness
   - Example: Coca-Cola's global advertising campaigns

2. **Product Differentiation**
   - Making products seem unique
   - Example: iPhone vs. Samsung Galaxy - similar function, different branding

3. **Quality & Features**
   - Improving product specifications
   - Example: Airlines offering better seats, entertainment, food

4. **Customer Service**
   - After-sales support, warranties
   - Example: Apple's Genius Bar support

5. **Loyalty Programs**
   - Rewards for repeat customers
   - Example: Tesco Clubcard, airline frequent flyer miles

**Why Non-Price Competition?**
- Price wars erode profits for all firms
- Kinked demand curve makes price changes risky
- Non-price factors can create lasting competitive advantages

**Exam Tip:** Explain WHY firms prefer non-price competition - link it to the kinked demand curve and interdependence!`
    },
    'exam tips': {
      keywords: ['exam', 'tips', 'technique', 'answer', 'marks', 'how to'],
      response: `**AQA Economics Exam Tips for Oligopoly Questions:**

**Essay Structure:**
1. **Define key terms** - Always start by defining oligopoly
2. **Use diagrams** - Kinked demand curve is worth marks
3. **Real-world examples** - UK supermarkets, airlines, telecoms
4. **Both sides** - Discuss advantages AND disadvantages
5. **Evaluation** - "However...", "On the other hand...", "It depends on..."

**Key Command Words:**
- **Explain**: Give reasons why something happens
- **Analyse**: Break down the issue, show cause and effect
- **Evaluate**: Weigh up both sides, make judgments

**Top Tips:**
1. **Always define oligopoly** - few large firms, high concentration ratio, interdependence
2. **Use specific data** - "5-firm concentration ratio of 60%+"
3. **Link concepts** - Connect kinked demand curve to non-price competition
4. **Draw diagrams clearly** - Label axes, curves, key points
5. **Apply to the context** - If question mentions supermarkets, use supermarket examples
6. **Evaluate throughout** - Don't save all evaluation for the end

**Common Mistakes to Avoid:**
- Don't confuse oligopoly with monopoly
- Don't forget to explain WHY (not just WHAT)
- Don't ignore the data/context in the question

**Time Management:**
- 15 marks = ~18 minutes
- 25 marks = ~30 minutes
- Leave time for evaluation!`
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const findBestMatch = (question) => {
    const lowerQuestion = question.toLowerCase();
    
    // Find the best matching response based on keywords
    let bestMatch = null;
    let maxMatches = 0;

    for (const [key, data] of Object.entries(qaDatabase)) {
      const matches = data.keywords.filter(keyword => 
        lowerQuestion.includes(keyword.toLowerCase())
      ).length;

      if (matches > maxMatches) {
        maxMatches = matches;
        bestMatch = data.response;
      }
    }

    if (bestMatch) return bestMatch;

    // Default response if no specific match
    return `**Great question about oligopolies!**

Based on your question, here are some key points from the AQA curriculum:

${oligopolyContent.substring(0, 800)}...

**To get a more specific answer, try asking about:**
- Kinked demand curve
- Concentration ratios
- Collusion and cartels
- Game theory and prisoner's dilemma
- Barriers to entry
- Non-price competition
- Exam tips and techniques

Or try rephrasing your question with these key terms!`;
  };

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setLoading(true);

    // Simulate processing time
    setTimeout(() => {
      const response = findBestMatch(currentInput);
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
      setLoading(false);
    }, 800);
  };

  const generateVideoSummary = async (videoUrl) => {
    setLoadingVideo(true);
    setVideoSummary(null);

    // Simulate processing time
    setTimeout(() => {
      const summary = `**📚 Comprehensive Video Study Summary**

## 1. Key Concepts Covered

**Market Structure Fundamentals:**
- Oligopoly is characterized by a few dominant firms controlling the majority of market share
- High barriers to entry prevent new competitors from entering the market
- Firms are interdependent - each firm's decisions affect competitors' strategies
- Price rigidity is common due to the kinked demand curve effect

**Strategic Behavior:**
- Firms must consider competitors' reactions before making pricing or output decisions
- Non-price competition is preferred over price competition to avoid destructive price wars

## 2. Important Definitions

**Oligopoly**: A market structure dominated by a small number of large firms with significant market power and high barriers to entry.

**Concentration Ratio**: The percentage of total market share held by the largest firms (typically measured using the top 3, 4, or 5 firms). A 5-firm ratio of 60%+ indicates oligopoly.

**Interdependence**: The situation where firms' decisions directly affect competitors' profits and strategies, leading to strategic behavior.

**Collusion**: When firms cooperate (formally or informally) to fix prices, restrict output, or divide markets to increase collective profits.

## 3. Real-World Examples

**UK Supermarkets** (Tesco, Asda, Sainsbury's, Morrisons, Aldi):
- Clear oligopoly with ~70% market concentration
- Heavy non-price competition through loyalty cards, advertising, store experience
- Tacit collusion through price matching policies

**Airlines** (British Airways, EasyJet, Ryanair):
- High barriers to entry due to aircraft costs, slots, safety regulations
- Price leadership behavior common
- Compete on routes, service quality, loyalty programs

**Smartphones** (Apple, Samsung, Google):
- Dominated by three major players globally
- Massive R&D spending creates barriers
- Brand loyalty is extremely strong

## 4. Exam Tips

**For Essay Questions:**
1. Always start by defining oligopoly with specific characteristics (few firms, high concentration, barriers)
2. Use the kinked demand curve diagram - this shows analytical skill
3. Include at least two real-world examples relevant to the question context
4. Evaluate using "It depends on..." - consider market conditions, firm size, product type

**For Data Questions:**
5. Calculate concentration ratios from given data
6. Link numerical evidence to theoretical concepts
7. Compare to perfect competition/monopoly benchmarks

**General Strategy:**
8. Link concepts together (e.g., kinked demand → non-price competition → advertising spending)
9. Use specific terminology correctly (allocative inefficiency, productive efficiency, dynamic efficiency)
10. Balance advantages (economies of scale, innovation) with disadvantages (higher prices, reduced choice)

## 5. Quick Revision Points

✓ **Definition**: Few large firms, 60%+ concentration ratio, high barriers, interdependence

✓ **Kinked Demand Curve**: Elastic above kink (rivals don't follow price rises), inelastic below (rivals match price cuts) → price rigidity

✓ **Collusion**: Overt (cartels - illegal) vs. Tacit (price leadership - legal but regulated)

✓ **Game Theory**: Prisoner's dilemma explains why collusion is unstable - dominant strategy to compete even though cooperation yields better outcomes

✓ **Barriers**: High startup costs, economies of scale, brand loyalty, legal barriers, control of distribution

✓ **Competition**: Non-price (advertising, quality, branding) preferred over price wars due to interdependence

✓ **Examples**: Supermarkets (Tesco, Asda), Airlines (BA, EasyJet), Energy (Big Six), Smartphones (Apple, Samsung)

✓ **Evaluation**: Benefits (economies of scale, innovation, variety) vs. Costs (higher prices, allocative inefficiency, potential collusion)

---

**💡 Pro Tip**: In exams, always connect theory to real examples. Instead of just explaining the kinked demand curve, say "This explains why supermarkets like Tesco rarely change prices but compete heavily on Clubcard rewards and advertising."`;

      setVideoSummary(summary);
      setLoadingVideo(false);
    }, 1500);
  };

  const quizQuestions = [
    {
      q: "What is the typical five-firm concentration ratio that indicates an oligopoly?",
      options: ["Around 30%", "Around 60%", "Around 90%", "100%"],
      correct: 1,
      explanation: "A 5-firm concentration ratio of around 60% or higher typically indicates an oligopoly, showing that the top 5 firms control a significant portion of the market."
    },
    {
      q: "What does the kinked demand curve explain?",
      options: ["Price flexibility", "Price rigidity", "Perfect competition", "Monopoly power"],
      correct: 1,
      explanation: "The kinked demand curve explains price rigidity in oligopolies - why firms tend to keep prices stable rather than frequently changing them."
    },
    {
      q: "Which is an example of overt collusion?",
      options: ["Price leadership", "Cartels", "Price wars", "Product differentiation"],
      correct: 1,
      explanation: "Cartels are formal agreements between firms to fix prices or restrict output, which is overt (open) collusion and is illegal in most countries."
    },
    {
      q: "Why is demand elastic above the current price in the kinked demand curve?",
      options: [
        "Competitors follow price increases",
        "Competitors don't follow price increases",
        "Consumers don't care about price",
        "The government sets prices"
      ],
      correct: 1,
      explanation: "Demand is elastic above the current price because if one firm raises prices, competitors won't follow, so the firm will lose many customers to cheaper rivals."
    },
    {
      q: "What is the dominant strategy in the prisoner's dilemma for oligopolies?",
      options: [
        "Always collude",
        "Always compete",
        "Alternate between colluding and competing",
        "Wait for competitors to decide first"
      ],
      correct: 1,
      explanation: "The dominant strategy is to compete (defect) because it minimizes risk, even though mutual collusion would yield higher profits for both firms."
    }
  ];

  const [currentQuiz, setCurrentQuiz] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState([]);
  const [showExplanation, setShowExplanation] = useState(false);

  const handleQuizSubmit = () => {
    if (selectedAnswer === null) return;
    
    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    if (currentQuiz < quizQuestions.length - 1) {
      setQuizAnswers([...quizAnswers, selectedAnswer]);
      setCurrentQuiz(currentQuiz + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      const finalAnswers = [...quizAnswers, selectedAnswer];
      const score = finalAnswers.filter((ans, idx) => ans === quizQuestions[idx].correct).length;
      setQuizScore(score);
    }
  };

  const resetQuiz = () => {
    setCurrentQuiz(0);
    setSelectedAnswer(null);
    setQuizAnswers([]);
    setQuizScore(null);
    setShowExplanation(false);
  };

  const flashcards = [
    { term: "Oligopoly", def: "Market structure dominated by a few large firms with significant market power, high barriers to entry, and interdependence between firms." },
    { term: "Concentration Ratio", def: "Percentage of market share held by the top N firms (usually 3, 4, or 5). A 5-firm ratio of 60%+ indicates oligopoly." },
    { term: "Interdependence", def: "When firms' decisions directly affect competitors' behavior and profits, requiring strategic thinking about rivals' reactions." },
    { term: "Collusion", def: "Agreement between firms to fix prices or restrict output. Can be overt (cartels - illegal) or tacit (price leadership - legal but regulated)." },
    { term: "Kinked Demand Curve", def: "Model explaining price rigidity: demand is elastic above current price (rivals don't follow rises) and inelastic below (rivals match cuts)." },
    { term: "Game Theory", def: "Mathematical framework for strategic decision-making. The prisoner's dilemma shows why collusion is unstable in oligopolies." },
    { term: "Barriers to Entry", def: "Factors preventing new firms from entering: high startup costs, economies of scale, brand loyalty, legal restrictions." },
    { term: "Non-Price Competition", def: "Competing through advertising, branding, quality, and service rather than price - preferred due to kinked demand curve." },
    { term: "Price Leadership", def: "Form of tacit collusion where smaller firms follow the pricing decisions of the dominant/largest firm in the market." },
    { term: "Nash Equilibrium", def: "Situation where no firm can improve its position by changing strategy (given rivals' strategies) - often results in competition over collusion." }
  ];

  const [currentCard, setCurrentCard] = useState(0);
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">📚 Oligopoly Study Tool</h1>
          <p className="text-gray-600 mt-2">Interactive study assistant for AQA Economics A-Level</p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1">
            {[
              { id: 'chat', icon: MessageSquare, label: 'AI Tutor Chat' },
              { id: 'video', icon: Video, label: 'Video Summaries' },
              { id: 'flashcards', icon: BookOpen, label: 'Flashcards' },
              { id: 'quiz', icon: Brain, label: 'Practice Quiz' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-4 px-6 font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'border-b-2 border-indigo-600 text-indigo-600 bg-indigo-50'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* AI Chat Tab */}
        {activeTab === 'chat' && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">💬 Ask Your Economics Tutor</h2>
            <p className="text-gray-600 mb-6">
              Ask about oligopoly concepts, exam techniques, or request clarifications. Try keywords like: kinked demand curve, collusion, game theory, barriers to entry, or exam tips.
            </p>

            <div className="border rounded-lg h-96 overflow-y-auto p-4 mb-4 bg-gray-50">
              {messages.length === 0 && (
                <div className="text-center text-gray-400 mt-20">
                  <MessageSquare className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="font-semibold mb-2">Start by asking a question!</p>
                  <div className="text-sm space-y-1">
                    <p>Try: "What is the kinked demand curve?"</p>
                    <p>Or: "Explain game theory in oligopolies"</p>
                    <p>Or: "Give me exam tips for oligopoly essays"</p>
                  </div>
                </div>
              )}

              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`mb-4 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}
                >
                  <div
                    className={`inline-block max-w-3xl p-3 rounded-lg ${
                      msg.role === 'user'
                        ? 'bg-indigo-600 text-white'
                        : 'bg-white border border-gray-200 text-gray-900'
                    }`}
                  >
                    <div className="whitespace-pre-wrap">{msg.content}</div>
                  </div>
                </div>
              ))}

              {loading && (
                <div className="text-left mb-4">
                  <div className="inline-block bg-white border border-gray-200 p-3 rounded-lg">
                    <Loader2 className="w-5 h-5 animate-spin text-indigo-600" />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ask a question about oligopoly..."
                className="flex-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                disabled={loading}
              />
              <button
                onClick={handleSendMessage}
                disabled={loading || !input.trim()}
                className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <Send className="w-5 h-5" />
                Send
              </button>
            </div>
          </div>
        )}

        {/* Video Summaries Tab */}
        {activeTab === 'video' && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">🎥 Video Study Summaries</h2>
            <p className="text-gray-600 mb-6">
              Generate comprehensive study summaries with key concepts, definitions, examples, exam tips, and quick revision points.
            </p>

            <div className="space-y-4 mb-6">
              <div className="border rounded-lg p-4 flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-lg">Oligopoly Explained - Video 1</h3>
                  <p className="text-sm text-gray-600">Standard AQA curriculum summary</p>
                </div>
                <button
                  onClick={() => generateVideoSummary('video-1')}
                  disabled={loadingVideo}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50 text-sm flex items-center gap-2"
                >
                  {loadingVideo ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                  Generate Summary
                </button>
              </div>

              <div className="border rounded-lg p-4 flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-lg">Oligopoly Explained - Video 2</h3>
                  <p className="text-sm text-gray-600">Advanced concepts and exam focus</p>
                </div>
                <button
                  onClick={() => generateVideoSummary('video-2')}
                  disabled={loadingVideo}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50 text-sm flex items-center gap-2"
                >
                  {loadingVideo ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                  Generate Summary
                </button>
              </div>
            </div>

            {videoSummary && (
              <div className="border rounded-lg p-6 bg-gray-50">
                <h3 className="text-xl font-bold mb-4 text-gray-900">📚 Video Study Summary</h3>
                <div className="prose max-w-none text-gray-700 whitespace-pre-wrap">
                  {videoSummary}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Flashcards Tab */}
        {activeTab === 'flashcards' && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">🎴 Flashcards</h2>
            <p className="text-gray-600 mb-6">
              Click the card to flip between terms and definitions. Use arrows to navigate through {flashcards.length} key concepts.
            </p>

            <div className="flex flex-col items-center">
              <div
                onClick={() => setFlipped(!flipped)}
                className="w-full max-w-2xl h-64 cursor-pointer mb-6"
              >
                <div className={`relative w-full h-full transition-all duration-500 ${flipped ? 'transform' : ''}`}>
                  {!flipped ? (
                    <div className="absolute w-full h-full bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg shadow-xl flex flex-col items-center justify-center p-8 text-white">
                      <div className="text-sm font-semibold mb-2 opacity-80">TERM</div>
                      <div className="text-3xl font-bold text-center mb-4">{flashcards[currentCard].term}</div>
                      <div className="text-sm opacity-70">Click to see definition</div>
                    </div>
                  ) : (
                    <div className="absolute w-full h-full bg-gradient-to-br from-purple-600 to-indigo-500 rounded-lg shadow-xl flex flex-col items-center justify-center p-8 text-white">
                      <div className="text-sm font-semibold mb-2 opacity-80">DEFINITION</div>
                      <div className="text-lg text-center leading-relaxed">{flashcards[currentCard].def}</div>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-4">
                <button
                  onClick={() => {
                    setCurrentCard(Math.max(0, currentCard - 1));
                    setFlipped(false);
                  }}
                  disabled={currentCard === 0}
                  className="bg-gray-200 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                >
                  ← Previous
                </button>
                <div className="text-gray-700 font-medium min-w-24 text-center">
                  {currentCard + 1} / {flashcards.length}
                </div>
                <button
                  onClick={() => {
                    setCurrentCard(Math.min(flashcards.length - 1, currentCard + 1));
                    setFlipped(false);
                  }}
                  disabled={currentCard === flashcards.length - 1}
                  className="bg-gray-200 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Quiz Tab */}
        {activeTab === 'quiz' && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">🧠 Practice Quiz</h2>
            <p className="text-gray-600 mb-6">
              Test your knowledge with {quizQuestions.length} practice questions on oligopoly. Get instant feedback!
            </p>

            {quizScore === null ? (
              <div>
                <div className="mb-4 text-sm text-gray-600 flex justify-between items-center">
                  <span>Question {currentQuiz + 1} of {quizQuestions.length}</span>
                  <span className="text-indigo-600 font-medium">
                    {quizAnswers.filter((ans, idx) => ans === quizQuestions[idx].correct).length} correct so far
                  </span>
                </div>
                <div className="mb-6">
                  <h3 className="text-xl font-semibold mb-4">{quizQuestions[currentQuiz].q}</h3>
                  <div className="space-y-3">
                    {quizQuestions[currentQuiz].options.map((option, idx) => (
                      <button
                        key={idx}
                        onClick={() => !showExplanation && setSelectedAnswer(idx)}
                        disabled={showExplanation}
                        className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                          showExplanation
                            ? idx === quizQuestions[currentQuiz].correct
                              ? 'border-green-500 bg-green-50'
                              : idx === selectedAnswer
                              ? 'border-red-500 bg-red-50'
                              : 'border-gray-200 bg-gray-50'
                            : selectedAnswer === idx
                            ? 'border-indigo-600 bg-indigo-50'
                            : 'border-gray-200 hover:border-indigo-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span>{option}</span>
                          {showExplanation && idx === quizQuestions[currentQuiz].correct && (
                            <CheckCircle className="w-5 h-5 text-green-600" />
                          )}
                          {showExplanation && idx === selectedAnswer && idx !== quizQuestions[currentQuiz].correct && (
                            <XCircle className="w-5 h-5 text-red-600" />
                          )}
                        </div>
                      </button>
                    ))}
                  </div>

                  {showExplanation && (
                    <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="font-semibold text-blue-900 mb-2">
                        {selectedAnswer === quizQuestions[currentQuiz].correct ? '✓ Correct!' : '✗ Incorrect'}
                      </div>
                      <p className="text-blue-800">{quizQuestions[currentQuiz].explanation}</p>
                    </div>
                  )}
                </div>

                <div className="flex gap-3">
                  {!showExplanation ? (
                    <button
                      onClick={handleQuizSubmit}
                      disabled={selectedAnswer === null}
                      className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                    >
                      Check Answer
                    </button>
                  ) : (
                    <button
                      onClick={handleNextQuestion}
                      className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 font-medium"
                    >
                      {currentQuiz < quizQuestions.length - 1 ? 'Next Question →' : 'View Results'}
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="text-center">
                {quizScore >= 4 ? (
                  <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
                ) : quizScore >= 3 ? (
                  <div className="w-20 h-20 mx-auto mb-4 text-yellow-500">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M9 9h.01M15 9h.01M8 13h8" stroke="white" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>
                ) : (
                  <XCircle className="w-20 h-20 text-red-500 mx-auto mb-4" />
                )}
                <h3 className="text-3xl font-bold mb-2">
                  Score: {quizScore} / {quizQuestions.length}
                </h3>
                <p className="text-xl text-gray-700 mb-2">
                  {quizScore >= 4 ? '🌟 Excellent!' : quizScore >= 3 ? '👍 Good effort!' : '📚 Keep studying!'}
                </p>
                <p className="text-gray-600 mb-6">
                  {quizScore >= 4 
                    ? 'You have a strong understanding of oligopolies. Ready for the exam!' 
                    : quizScore >= 3
                    ? 'You have a solid foundation. Review the topics you missed.'
                    : 'Review the material and try again. Use the flashcards and chat tutor!'}
                </p>
                <button
                  onClick={resetQuiz}
                  className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700 font-medium"
                >
                  Retake Quiz
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-gray-600 text-sm">
          Interactive Study Tool • AQA Economics A-Level • Self-contained version with pre-programmed responses
        </div>
      </div>
    </div>
  );
};

export default OligopolyStudyTool;