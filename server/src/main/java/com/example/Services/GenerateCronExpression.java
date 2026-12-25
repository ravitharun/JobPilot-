package com.example.Services;

import java.util.List;
import java.util.StringJoiner;

public class GenerateCronExpression {

    public String GenerateCron_Expression(
            int hour,
            int minute,
            String frequency,
            List<String> days) {

        switch (frequency.toUpperCase()) {

            case "DAILY":
                return String.format(
                        "0 %d %d * * ?",
                        minute, hour);

            case "WEEKLY":

                if (days == null || days.isEmpty()) {
                    throw new IllegalArgumentException(
                            "Please select at least one day");
                }

                StringJoiner selectedDays = new StringJoiner(",");

                for (String day : days) {
                    selectedDays.add(day.toUpperCase());
                }

                return String.format(
                        "0 %d %d ? * %s",
                        minute, hour, selectedDays);

            case "MONTHLY":
                return String.format(
                        "0 %d %d 1 * ?",
                        minute, hour);

            default:
                throw new IllegalArgumentException(
                        "Invalid frequency: " + frequency);
        }
    }
}