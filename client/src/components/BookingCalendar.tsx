import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { addDays, format, differenceInDays, isBefore, startOfDay } from "date-fns";
import { DateRange } from "react-day-picker";
import { trpc } from "@/lib/trpc";
import { CalendarIcon, AlertCircle } from "lucide-react";

interface BookingCalendarProps {
  productId: number;
  onDateSelect: (dates: { startDate: Date; endDate: Date } | null) => void;
  selectedDates: { startDate: Date; endDate: Date } | null;
}

export default function BookingCalendar({ productId, onDateSelect, selectedDates }: BookingCalendarProps) {
  const [dateRange, setDateRange] = useState<DateRange | undefined>(
    selectedDates
      ? { from: selectedDates.startDate, to: selectedDates.endDate }
      : undefined
  );

  // Fetch unavailable dates for this product
  const { data: unavailableDates } = trpc.bookings.getUnavailableDates.useQuery({
    productId,
  });

  const handleDateSelect = (range: DateRange | undefined) => {
    setDateRange(range);

    if (range?.from && range?.to) {
      onDateSelect({
        startDate: range.from,
        endDate: range.to,
      });
    } else {
      onDateSelect(null);
    }
  };

  // Disable dates that are already booked or in the past
  const isDateDisabled = (date: Date) => {
    // Disable past dates
    if (isBefore(startOfDay(date), startOfDay(new Date()))) {
      return true;
    }

    // Disable unavailable dates
    if (unavailableDates) {
      return unavailableDates.some((unavailable) => {
        const checkDate = startOfDay(date);
        const unavailableStart = startOfDay(new Date(unavailable.startDate));
        const unavailableEnd = startOfDay(new Date(unavailable.endDate));
        return checkDate >= unavailableStart && checkDate <= unavailableEnd;
      });
    }

    return false;
  };

  const calculateDuration = () => {
    if (dateRange?.from && dateRange?.to) {
      return differenceInDays(dateRange.to, dateRange.from) + 1;
    }
    return 0;
  };

  const duration = calculateDuration();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CalendarIcon className="h-5 w-5" />
          Select Your Dates
        </CardTitle>
        <CardDescription>
          Choose your event start and end dates. Unavailable dates are disabled.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-center">
          <Calendar
            mode="range"
            selected={dateRange}
            onSelect={handleDateSelect}
            numberOfMonths={2}
            disabled={isDateDisabled}
            className="rounded-md border"
          />
        </div>

        {dateRange?.from && dateRange?.to && (
          <div className="p-4 bg-muted rounded-lg space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Start Date:</span>
              <span className="text-sm">{format(dateRange.from, "PPP")}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">End Date:</span>
              <span className="text-sm">{format(dateRange.to, "PPP")}</span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t">
              <span className="font-semibold">Duration:</span>
              <Badge variant="secondary" className="text-base">
                {duration} {duration === 1 ? "day" : "days"}
              </Badge>
            </div>
          </div>
        )}

        {!dateRange?.from && (
          <div className="flex items-start gap-2 p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
            <AlertCircle className="h-4 w-4 text-blue-600 dark:text-blue-400 mt-0.5" />
            <p className="text-sm text-blue-900 dark:text-blue-100">
              Select a start date, then select an end date to see your booking duration
            </p>
          </div>
        )}

        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded border-2 border-primary bg-primary/10"></div>
            <span>Selected</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-muted"></div>
            <span>Unavailable</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
