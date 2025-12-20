import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dices, RotateCcw } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const RandomNumberGenerator = () => {
  const [min, setMin] = useState<number>(1);
  const [max, setMax] = useState<number>(100);
  const [drawnNumbers, setDrawnNumbers] = useState<number[]>([]);
  const [currentNumber, setCurrentNumber] = useState<number | null>(null);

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
      if (!drawnNumbers.includes(i)) {
        allNumbers.push(i);
      }
    }

    // Pick a random number from the remaining numbers
    const randomIndex = Math.floor(Math.random() * allNumbers.length);
    const newNumber = allNumbers[randomIndex];

    setCurrentNumber(newNumber);
    setDrawnNumbers((prev) => [newNumber, ...prev]);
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
    <div className="min-h-screen bg-background p-4 sm:p-8">
      <div className="mx-auto max-w-2xl space-y-6">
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
        <Card className="border-2 border-primary/20">
          <CardContent className="py-8">
            <div className="text-center">
              {currentNumber !== null ? (
                <span className="text-7xl font-bold text-primary sm:text-8xl">
                  {currentNumber}
                </span>
              ) : (
                <span className="text-4xl text-muted-foreground">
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

        {/* History */}
        {drawnNumbers.length > 0 && (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-medium">Draw History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {drawnNumbers.map((num, index) => (
                  <div
                    key={`${num}-${index}`}
                    className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium ${
                      index === 0
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {num}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default RandomNumberGenerator;
