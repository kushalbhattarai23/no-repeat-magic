import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Grid3X3, RotateCcw } from "lucide-react";
import { toast } from "@/hooks/use-toast";

type BingoCard = number[][];

const generateBingoCard = (maxNumber: number): BingoCard => {
  const pool = Array.from({ length: maxNumber }, (_, i) => i + 1);
  
  // Shuffle and pick 25 numbers
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  
  const selected = pool.slice(0, 25);
  
  // Create 5x5 grid
  const card: BingoCard = [];
  for (let row = 0; row < 5; row++) {
    card.push(selected.slice(row * 5, row * 5 + 5));
  }
  
  return card;
};

const BingoCardGenerator = () => {
  const [cards, setCards] = useState<BingoCard[]>([]);
  const [cardCount, setCardCount] = useState<number>(20);
  const [maxNumber, setMaxNumber] = useState<number>(50);

  const generateCards = useCallback(() => {
    if (maxNumber < 25) {
      toast({
        title: "Invalid Range",
        description: "Maximum number must be at least 25 for a 5×5 bingo card.",
        variant: "destructive",
      });
      return;
    }
    if (cardCount < 1) {
      toast({
        title: "Invalid Count",
        description: "Please enter at least 1 card to generate.",
        variant: "destructive",
      });
      return;
    }
    const newCards: BingoCard[] = [];
    for (let i = 0; i < cardCount; i++) {
      newCards.push(generateBingoCard(maxNumber));
    }
    setCards(newCards);
  }, [cardCount, maxNumber]);

  const handleReset = () => {
    setCards([]);
  };

  return (
    <div className="bg-background">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Bingo Card Generator
          </h1>
          <p className="mt-2 text-muted-foreground">
            Generate unique 5×5 bingo cards with custom settings
          </p>
        </div>

        {/* Settings */}
        <Card className="max-w-md mx-auto">
          <CardContent className="pt-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="cardCount">Number of Cards</Label>
                <Input
                  id="cardCount"
                  type="number"
                  min={1}
                  value={cardCount}
                  onChange={(e) => setCardCount(parseInt(e.target.value, 10) || 1)}
                  className="text-center text-lg"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="maxNumber">Max Number (1 to X)</Label>
                <Input
                  id="maxNumber"
                  type="number"
                  min={25}
                  value={maxNumber}
                  onChange={(e) => setMaxNumber(parseInt(e.target.value, 10) || 25)}
                  className="text-center text-lg"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-center gap-3">
          <Button onClick={generateCards} className="h-14 px-8 text-lg">
            <Grid3X3 className="mr-2 h-5 w-5" />
            Generate {cardCount} Card{cardCount !== 1 ? "s" : ""}
          </Button>
          <Button
            onClick={handleReset}
            variant="outline"
            className="h-14 px-6"
            disabled={cards.length === 0}
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            Clear
          </Button>
        </div>

        {/* Cards Grid */}
        {cards.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {cards.map((card, cardIndex) => (
              <Card key={cardIndex} className="overflow-hidden">
                <CardHeader className="py-2 px-3 bg-primary/5">
                  <CardTitle className="text-sm font-medium text-center">
                    Card #{cardIndex + 1}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-2">
                  <div className="grid grid-cols-5 gap-1">
                    {card.flat().map((num, cellIndex) => (
                      <div
                        key={cellIndex}
                        className="flex h-10 w-full items-center justify-center rounded bg-muted text-sm font-medium text-foreground"
                      >
                        {num}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {cards.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            Click "Generate" to create bingo cards
          </div>
        )}
      </div>
    </div>
  );
};

export default BingoCardGenerator;
