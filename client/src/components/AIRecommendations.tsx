import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { trpc } from "@/lib/trpc";
import { Loader2, Sparkles } from "lucide-react";
import { Streamdown } from "streamdown";

export default function AIRecommendations() {
  const [eventType, setEventType] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [budget, setBudget] = useState("");
  const [showRecommendations, setShowRecommendations] = useState(false);

  const { data: recommendations, isLoading, refetch } = trpc.ai.getRecommendations.useQuery(
    {
      eventType,
      guestCount: guestCount ? parseInt(guestCount) : undefined,
      budget: budget ? parseFloat(budget) : undefined,
    },
    {
      enabled: showRecommendations && eventType.length > 0,
    }
  );

  const handleGetRecommendations = () => {
    if (eventType.trim()) {
      setShowRecommendations(true);
      refetch();
    }
  };

  return (
    <Card className="mt-8">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          AI-Powered Product Recommendations
        </CardTitle>
        <CardDescription>
          Tell us about your event and we'll suggest the perfect products for you
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="eventType">Event Type *</Label>
            <Input
              id="eventType"
              placeholder="e.g., Wedding, Corporate Event"
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="guestCount">Guest Count (Optional)</Label>
            <Input
              id="guestCount"
              type="number"
              placeholder="e.g., 50"
              value={guestCount}
              onChange={(e) => setGuestCount(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="budget">Budget £ (Optional)</Label>
            <Input
              id="budget"
              type="number"
              placeholder="e.g., 1000"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
            />
          </div>
        </div>

        <Button
          onClick={handleGetRecommendations}
          disabled={!eventType.trim() || isLoading}
          className="w-full md:w-auto"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating Recommendations...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              Get AI Recommendations
            </>
          )}
        </Button>

        {recommendations && (
          <div className="mt-6 p-4 bg-muted rounded-lg space-y-4">
            <div>
              <h4 className="font-semibold text-lg mb-2">Recommended Product</h4>
              <p className="text-primary font-medium">{recommendations.primaryProduct}</p>
              <p className="text-sm text-muted-foreground mt-1">{recommendations.reasoning}</p>
            </div>

            {recommendations.recommendedAddOns.length > 0 && (
              <div>
                <h4 className="font-semibold mb-2">Suggested Add-ons</h4>
                <ul className="list-disc list-inside space-y-1">
                  {recommendations.recommendedAddOns.map((addon: string, index: number) => (
                    <li key={index} className="text-sm">
                      {addon}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h4 className="font-semibold mb-2">Estimated Total</h4>
              <p className="text-2xl font-bold text-primary">
                £{(recommendations.totalEstimate / 100).toFixed(2)}
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                <Streamdown>{recommendations.explanation}</Streamdown>
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
