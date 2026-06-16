"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardFooter } from "@/components/ui/card"

export function Calendar20({
  selectedDate,
  onSelectDate,
  selectedTime,
  onSelectTime,
  onContinue,
}: {
  selectedDate?: Date | undefined;
  onSelectDate?: (date: Date | undefined) => void;
  selectedTime?: string | null;
  onSelectTime?: (time: string | null) => void;
  onContinue?: () => void;
} = {}) {
  const [localDate, setLocalDate] = React.useState<Date | undefined>(
    new Date()
  )
  const [localTime, setLocalTime] = React.useState<string | null>("11:30 AM")

  const date = selectedDate !== undefined ? selectedDate : localDate
  const setDate = onSelectDate || setLocalDate

  const activeTime = selectedTime !== undefined ? selectedTime : localTime
  const setActiveTime = onSelectTime || setLocalTime

  const timeSlots = [
    // Lunch: 11:00 AM - 4:30 PM
    "11:00 AM",
    "11:30 AM",
    "12:00 PM",
    "12:30 PM",
    "1:00 PM",
    "1:30 PM",
    "2:00 PM",
    "2:30 PM",
    "3:00 PM",
    "3:30 PM",
    "4:00 PM",
    "4:30 PM",
    // Dinner: 6:30 PM - 10:15 PM
    "6:30 PM",
    "7:00 PM",
    "7:30 PM",
    "8:00 PM",
    "8:30 PM",
    "9:00 PM",
    "9:30 PM",
    "10:00 PM",
    "10:15 PM"
  ]

  return (
    <Card className="gap-0 p-0 overflow-hidden bg-[#241511] border border-gold-soft/15">
      <CardContent className="relative p-0 flex flex-col md:flex-row md:pr-48">
        <div className="p-6 flex justify-center items-center flex-1 bg-transparent">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            defaultMonth={date || new Date()}
            showOutsideDays={false}
            className="bg-transparent p-0"
            classNames={{
              caption_label: "text-sm font-medium text-white",
              day_button: "relative flex size-9 items-center justify-center whitespace-nowrap rounded-lg p-0 text-white outline-offset-2 hover:bg-gold/20 group-data-[selected]:bg-[#B8860B] hover:text-gold group-data-[selected]:text-white group-data-[outside]:text-white/30 group-data-[outside]:group-data-[selected]:text-white cursor-pointer",
              button_previous: "size-9 text-[#D4A843] hover:text-white p-0 cursor-pointer",
              button_next: "size-9 text-[#D4A843] hover:text-white p-0 cursor-pointer",
              weekday: "size-9 p-0 text-xs font-medium text-white/70",
            }}
            formatters={{
              formatWeekdayName: (date) => {
                return date.toLocaleString("en-US", { weekday: "short" })
              },
            }}
          />
        </div>
        <div className="no-scrollbar flex flex-col gap-4 overflow-y-auto border-t border-gold-soft/10 p-6 max-h-52 w-full md:absolute md:inset-y-0 md:right-0 md:max-h-none md:w-48 md:border-t-0 md:border-l md:border-gold-soft/10">
          <div className="text-[10px] uppercase tracking-[0.2em] text-[#D4A843] mb-1 font-body text-center md:text-left">
            Select Time
          </div>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-1 md:gap-2">
            {timeSlots.map((time) => (
              <Button
                key={time}
                type="button"
                variant={activeTime === time ? "default" : "outline"}
                onClick={() => setActiveTime(time)}
                className={`w-full py-1.5 h-8 font-body text-xs cursor-pointer shadow-none ${
                  activeTime === time 
                    ? "bg-[#B8860B] text-white font-semibold" 
                    : "border-gold-soft/30 text-white hover:bg-gold/20 hover:text-white"
                }`}
              >
                {time}
              </Button>
            ))}
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-4 border-t border-gold-soft/10 px-6 py-5 md:flex-row md:items-center">
        <div className="text-sm font-body text-white/90 text-center md:text-left flex-1">
          {date && activeTime ? (
            <>
              Selected:{" "}
              <span className="font-semibold text-gold-bright">
                {date.toLocaleDateString("en-US", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                })}
              </span>{" "}
              at <span className="font-semibold text-gold-bright">{activeTime}</span>
            </>
          ) : (
            <>Select a date and time for your reservation.</>
          )}
        </div>
        {onContinue && (
          <Button
            type="button"
            disabled={!date || !activeTime}
            onClick={onContinue}
            className="w-full md:w-auto bg-[#B8860B] hover:bg-[#B8860B]/90 text-white font-semibold px-6 py-2 h-9 cursor-pointer"
          >
            Confirm
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}
