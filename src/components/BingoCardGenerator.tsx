import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Grid3X3, RotateCcw } from "lucide-react";

type BingoCard = number[][];

const generateBingoCard = (): BingoCard => {
  const numbers: number[] = [];
  const pool = Array.from({ length: 50 }, (_, i) => i + 1);
  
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

  const generateCards = useCallback(() => {
    const newCards: BingoCard[] = [];
    for (let i = 0; i < 20; i++) {
      newCards.push(generateBingoCard());
    }
    setCards(newCards);
  }, []);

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
            Generate 20 unique 5×5 bingo cards with numbers 1-50
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center gap-3">
          <Button onClick={generateCards} className="h-14 px-8 text-lg">
            <Grid3X3 className="mr-2 h-5 w-5" />
            Generate 20 Cards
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
            Click "Generate 20 Cards" to create bingo cards
          </div>
        )}
      </div>
    </div>
  );
};

export default BingoCardGenerator;
