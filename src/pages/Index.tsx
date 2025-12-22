import RandomNumberGenerator from "@/components/RandomNumberGenerator";
import BingoCardGenerator from "@/components/BingoCardGenerator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl p-4 sm:p-8">
        <Tabs defaultValue="raffle" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-6">
            <TabsTrigger value="raffle">Raffle Draw</TabsTrigger>
            <TabsTrigger value="bingo">Bingo Cards</TabsTrigger>
          </TabsList>
          <TabsContent value="raffle">
            <RandomNumberGenerator />
          </TabsContent>
          <TabsContent value="bingo">
            <BingoCardGenerator />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Index;
