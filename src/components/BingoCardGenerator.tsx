import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Grid3X3, RotateCcw, Download } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import jsPDF from "jspdf";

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

  const downloadPDF = useCallback(() => {
    if (cards.length === 0) {
      toast({
        title: "No Cards",
        description: "Please generate cards first before downloading.",
        variant: "destructive",
      });
      return;
    }

    const pdf = new jsPDF("portrait", "mm", "a4");
    const margin = 10;
    const cardWidth = 85;
    const cardHeight = 85;
    const cellSize = 14;
    const headerHeight = 5;
    const gapX = 5;
    const gapY = 10;
    const cardsPerRow = 2;
    const cardsPerCol = 3;
    const cardsPerPage = cardsPerRow * cardsPerCol;

    // Calculate grid offset to center on page
    const gridStartX = margin;
    const gridStartY = margin;

    cards.forEach((card, cardIndex) => {
      if (cardIndex > 0 && cardIndex % cardsPerPage === 0) {
        pdf.addPage();
      }

      const pageCardIndex = cardIndex % cardsPerPage;
      const col = pageCardIndex % cardsPerRow;
      const row = Math.floor(pageCardIndex / cardsPerRow);

      const startX = gridStartX + col * (cardWidth + gapX);
      const startY = gridStartY + row * (cardHeight + gapY);

    
      // Calculate cell offset to center grid within card
      const gridWidth = 5 * cellSize;
      const cellOffsetX = startX + (cardWidth - gridWidth) / 2;
      const cellOffsetY = startY + 12;

      // Numbers grid
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(11);
      pdf.setTextColor(0, 0, 0);
      card.forEach((rowNums, rowIdx) => {
        rowNums.forEach((num, colIdx) => {
          const cellX = cellOffsetX + colIdx * cellSize;
          const cellY = cellOffsetY + headerHeight + rowIdx * cellSize;
          
          // Alternate background for readability
          if ((rowIdx + colIdx) % 2 === 0) {
            pdf.setFillColor(250, 250, 250);
          } else {
            pdf.setFillColor(235, 235, 235);
          }
          pdf.setDrawColor(150, 150, 150);
          pdf.rect(cellX, cellY, cellSize, cellSize, "FD");
          
          pdf.setTextColor(0, 0, 0);
          pdf.text(String(num), cellX + cellSize / 2, cellY + 9.5, { align: "center" });
        });
      });
    });

    pdf.save(`bingo-cards-${cards.length}.pdf`);
    toast({
      title: "PDF Downloaded",
      description: `${cards.length} bingo card(s) saved as PDF.`,
    });
  }, [cards]);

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
          <Button
            onClick={downloadPDF}
            variant="secondary"
            className="h-14 px-6"
            disabled={cards.length === 0}
          >
            <Download className="mr-2 h-4 w-4" />
            Download PDF
          </Button>
        </div>

        {/* Cards Grid */}
        {cards.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {cards.map((card, cardIndex) => (
              <Card key={cardIndex} className="overflow-hidden">
                <CardHeader className="py-2 px-3 bg-gradient-to-r from-[hsl(var(--bingo-b))] via-[hsl(var(--bingo-n))] to-[hsl(var(--bingo-o))]">
                  <CardTitle className="text-sm font-medium text-center text-white">
                    Card #{cardIndex + 1}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-3 bg-muted/30">
                  {/* BINGO Header */}
                  <div className="grid grid-cols-5 gap-1 mb-1">
                    {["B", "I", "N", "G", "O"].map((letter) => (
                      <div
                        key={letter}
                        className={`flex h-8 items-center justify-center rounded-t font-bold text-white text-sm
                          ${letter === "B" ? "bg-[hsl(var(--bingo-b))]" : ""}
                          ${letter === "I" ? "bg-[hsl(var(--bingo-i))]" : ""}
                          ${letter === "N" ? "bg-[hsl(var(--bingo-n))]" : ""}
                          ${letter === "G" ? "bg-[hsl(var(--bingo-g))]" : ""}
                          ${letter === "O" ? "bg-[hsl(var(--bingo-o))]" : ""}
                        `}
                      >
                        {letter}
                      </div>
                    ))}
                  </div>
                  {/* Numbers Grid */}
                  <div className="grid grid-cols-5 gap-1">
                    {card.flat().map((num, cellIndex) => {
                      const colIndex = cellIndex % 5;
                      const ballClass = ["bingo-ball-b", "bingo-ball-i", "bingo-ball-n", "bingo-ball-g", "bingo-ball-o"][colIndex];
                      return (
                        <div
                          key={cellIndex}
                          className={`bingo-ball h-10 w-full text-sm text-white animate-ball-pop ${ballClass}`}
                          style={{ animationDelay: `${cellIndex * 20}ms` }}
                        >
                          {num}
                        </div>
                      );
                    })}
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
