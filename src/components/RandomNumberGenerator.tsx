import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dices, RotateCcw } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const BALL_COLORS = [
  "217 91% 60%",  // Blue
  "142 76% 36%",  // Green
  "25 95% 53%",   // Orange
  "280 87% 65%",  // Purple
  "0 84% 60%",    // Red
  "45 93% 47%",   // Yellow
  "330 81% 60%",  // Pink
  "180 70% 45%",  // Teal
];

const getRandomColor = () => {
  return BALL_COLORS[Math.floor(Math.random() * BALL_COLORS.length)];
};

// English number words
const ones = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 
              'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 
              'seventeen', 'eighteen', 'nineteen'];
const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

const numberToEnglish = (num: number): string => {
  if (num < 20) return ones[num];
  if (num < 100) {
    return tens[Math.floor(num / 10)] + (num % 10 !== 0 ? ' ' + ones[num % 10] : '');
  }
  return num.toString();
};

// Nepali number words
const nepaliOnes = ['', 'एक', 'दुई', 'तीन', 'चार', 'पाँच', 'छ', 'सात', 'आठ', 'नौ', 
                    'दश', 'एघार', 'बाह्र', 'तेह्र', 'चौध', 'पन्ध्र', 'सोह्र', 
                    'सत्र', 'अठार', 'उन्नाइस'];
const nepaliTens = ['', '', 'बीस', 'तीस', 'चालीस', 'पचास', 'साठी', 'सत्तरी', 'अस्सी', 'नब्बे'];
const nepaliTensOnes: { [key: number]: string[] } = {
  20: ['बीस', 'एक्काइस', 'बाइस', 'तेइस', 'चौबीस', 'पच्चीस', 'छब्बीस', 'सत्ताइस', 'अठ्ठाइस', 'उनन्तीस'],
  30: ['तीस', 'एकत्तीस', 'बत्तीस', 'तेत्तीस', 'चौंतीस', 'पैंतीस', 'छत्तीस', 'सैंतीस', 'अठतीस', 'उनन्चालीस'],
  40: ['चालीस', 'एकचालीस', 'बयालीस', 'त्रिचालीस', 'चवालीस', 'पैंतालीस', 'छयालीस', 'सतचालीस', 'अठचालीस', 'उनन्चास'],
  50: ['पचास', 'एकाउन्न', 'बाउन्न', 'त्रिपन्न', 'चउन्न', 'पचपन्न', 'छपन्न', 'सन्ताउन्न', 'अन्ठाउन्न', 'उनन्साठी'],
  60: ['साठी', 'एकसट्ठी', 'बयसट्ठी', 'त्रिसट्ठी', 'चौंसट्ठी', 'पैंसट्ठी', 'छयसट्ठी', 'सतसट्ठी', 'अठसट्ठी', 'उनन्सत्तरी'],
  70: ['सत्तरी', 'एकहत्तर', 'बहत्तर', 'त्रिहत्तर', 'चौहत्तर', 'पचहत्तर', 'छयहत्तर', 'सतहत्तर', 'अठहत्तर', 'उनासी'],
  80: ['अस्सी', 'एकासी', 'बयासी', 'त्रियासी', 'चौरासी', 'पचासी', 'छयासी', 'सतासी', 'अठासी', 'उनान्नब्बे'],
  90: ['नब्बे', 'एकानब्बे', 'बयानब्बे', 'त्रियानब्बे', 'चौरानब्बे', 'पन्चानब्बे', 'छयानब्बे', 'सन्तानब्बे', 'अन्ठानब्बे', 'उनान्सय'],
};

const numberToNepali = (num: number): string => {
  if (num < 20) return nepaliOnes[num];
  if (num < 100) {
    const tensDigit = Math.floor(num / 10) * 10;
    const onesDigit = num % 10;
    return nepaliTensOnes[tensDigit]?.[onesDigit] || nepaliTens[Math.floor(num / 10)];
  }
  if (num === 100) return 'एक सय';
  return num.toString();
};

// Play a chime sound using Web Audio API
const playChimeSound = () => {
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  
  const playNote = (frequency: number, startTime: number, duration: number) => {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, startTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
    
    oscillator.start(startTime);
    oscillator.stop(startTime + duration);
  };
  
  const now = audioContext.currentTime;
  playNote(523.25, now, 0.15);        // C5
  playNote(659.25, now + 0.1, 0.15);  // E5
  playNote(783.99, now + 0.2, 0.3);   // G5
};

// Speak the number in English and Nepali
const speakNumber = (num: number) => {
  if (!('speechSynthesis' in window)) return;
  
  window.speechSynthesis.cancel();
  
  // Speak in English
  const englishText = numberToEnglish(num);
  const englishUtterance = new SpeechSynthesisUtterance(englishText);
  englishUtterance.lang = 'en-US';
  englishUtterance.rate = 0.9;
  
  // Speak in Nepali after English
  englishUtterance.onend = () => {
    setTimeout(() => {
      const nepaliText = numberToNepali(num);
      const nepaliUtterance = new SpeechSynthesisUtterance(nepaliText);
      
      // Try Nepali first, fallback to Hindi which has better browser support
      const voices = window.speechSynthesis.getVoices();
      const nepaliVoice = voices.find(v => v.lang.startsWith('ne'));
      const hindiVoice = voices.find(v => v.lang.startsWith('hi'));
      
      if (nepaliVoice) {
        nepaliUtterance.voice = nepaliVoice;
        nepaliUtterance.lang = nepaliVoice.lang;
      } else if (hindiVoice) {
        nepaliUtterance.voice = hindiVoice;
        nepaliUtterance.lang = hindiVoice.lang;
      } else {
        nepaliUtterance.lang = 'hi-IN';
      }
      
      nepaliUtterance.rate = 0.85;
      window.speechSynthesis.speak(nepaliUtterance);
    }, 400);
  };
  
  window.speechSynthesis.speak(englishUtterance);
};

type DrawnNumber = {
  value: number;
  color: string;
};

const RandomNumberGenerator = () => {
  const [min, setMin] = useState<number>(1);
  const [max, setMax] = useState<number>(100);
  const [drawnNumbers, setDrawnNumbers] = useState<DrawnNumber[]>([]);
  const [currentNumber, setCurrentNumber] = useState<DrawnNumber | null>(null);

  const totalPossible = max - min + 1;
  const remainingCount = totalPossible - drawnNumbers.length;

  const generateNumber = useCallback(() => {
    if (min >= max) {
      toast({
        title: "Invalid Range",
        description: "Minimum must be less than maximum.",
        variant: "destructive",
      });
      return;
    }

    if (drawnNumbers.length >= totalPossible) {
      toast({
        title: "All Numbers Drawn",
        description: "All possible numbers have been drawn. Reset to start again.",
        variant: "destructive",
      });
      return;
    }

    // Get all possible numbers that haven't been drawn yet
    const allNumbers: number[] = [];
    for (let i = min; i <= max; i++) {
      if (!drawnNumbers.some(d => d.value === i)) {
        allNumbers.push(i);
      }
    }

    // Pick a random number from the remaining numbers
    const randomIndex = Math.floor(Math.random() * allNumbers.length);
    const newNumber = allNumbers[randomIndex];
    const newDrawn: DrawnNumber = { value: newNumber, color: getRandomColor() };

    setCurrentNumber(newDrawn);
    setDrawnNumbers((prev) => [newDrawn, ...prev]);
    
    // Play sound and speak the number
    playChimeSound();
    setTimeout(() => speakNumber(newNumber), 500);
  }, [min, max, drawnNumbers, totalPossible]);

  const handleReset = () => {
    setDrawnNumbers([]);
    setCurrentNumber(null);
    toast({
      title: "Reset Complete",
      description: "All drawn numbers have been cleared.",
    });
  };

  const handleMinChange = (value: string) => {
    const num = parseInt(value, 10);
    if (!isNaN(num)) {
      setMin(num);
    }
  };

  const handleMaxChange = (value: string) => {
    const num = parseInt(value, 10);
    if (!isNaN(num)) {
      setMax(num);
    }
  };

  return (
    <div className="bg-background">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Main Content */}
          <div className="flex-1 space-y-6">
            {/* Header */}
            <div className="text-center">
              <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Raffle Draw
              </h1>
              <p className="mt-2 text-muted-foreground">
                Generate unique random numbers for your lottery or raffle
              </p>
            </div>

            {/* Range Inputs */}
            <Card>
              <CardContent className="pt-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="min">Minimum</Label>
                    <Input
                      id="min"
                      type="number"
                      value={min}
                      onChange={(e) => handleMinChange(e.target.value)}
                      className="text-center text-lg"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="max">Maximum</Label>
                    <Input
                      id="max"
                      type="number"
                      value={max}
                      onChange={(e) => handleMaxChange(e.target.value)}
                      className="text-center text-lg"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Current Number Display */}
            <Card className="border-2 border-primary/20 bg-gradient-to-br from-background to-muted/30">
              <CardContent className="py-12">
                <div className="flex justify-center items-center">
                  {currentNumber !== null ? (
                    <div
                      key={currentNumber.value}
                      className="raffle-ball animate-ball-reveal"
                      style={{
                        background: `radial-gradient(circle at 30% 30%, hsl(${currentNumber.color} / 0.7), hsl(${currentNumber.color}) 50%, hsl(${currentNumber.color} / 0.8) 100%)`,
                        boxShadow: `inset -8px -8px 20px hsl(0 0% 0% / 0.3), inset 8px 8px 20px hsl(0 0% 100% / 0.2), 0 10px 30px hsl(0 0% 0% / 0.3), 0 0 60px hsl(${currentNumber.color} / 0.4)`,
                      }}
                    >
                      <span className="relative z-10 text-5xl sm:text-6xl font-bold text-white drop-shadow-lg">
                        {currentNumber.value}
                      </span>
                    </div>
                  ) : (
                    <span className="text-2xl sm:text-3xl text-muted-foreground">
                      Press Draw to begin
                    </span>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                onClick={generateNumber}
                className="flex-1 h-14 text-lg"
                disabled={remainingCount <= 0}
              >
                <Dices className="mr-2 h-5 w-5" />
                Draw Number
              </Button>
              <Button
                onClick={handleReset}
                variant="outline"
                className="h-14 px-6"
                disabled={drawnNumbers.length === 0}
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                Reset
              </Button>
            </div>

            {/* Draw Counter */}
            <div className="text-center text-sm text-muted-foreground">
              {drawnNumbers.length} of {totalPossible > 0 ? totalPossible : 0} numbers drawn
              {remainingCount > 0 && ` • ${remainingCount} remaining`}
            </div>
          </div>

          {/* History Sidebar */}
          {drawnNumbers.length > 0 && (
            <div className="lg:w-64">
              <Card className="sticky top-4">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg font-medium">Draw History</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 max-h-[400px] overflow-y-auto">
                    {drawnNumbers.map((item, index) => (
                      <div
                        key={`${item.value}-${index}`}
                        className={`raffle-ball-small ${index === 0 ? "ring-2 ring-primary ring-offset-2" : ""}`}
                        style={{
                          background: `radial-gradient(circle at 30% 30%, hsl(${item.color} / 0.8), hsl(${item.color}))`,
                        }}
                      >
                        {item.value}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RandomNumberGenerator;
