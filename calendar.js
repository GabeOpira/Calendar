"use strict";
const getElement = selector => document.querySelector(selector);

const monthNames = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"];

// create a <td> cell, with the day number if there is one
const createCell = (dayNumber, isToday) => {
    const td = document.createElement("td");
    if (dayNumber) {
        td.textContent = dayNumber;
    }
    if (isToday) {
        td.classList.add("today");
    }
    return td;
};

// build the calendar for the month that contains the date passed in
const displayCalendar = date => {
    const year = date.getFullYear();
    const month = date.getMonth();      // 0 = January
    const today = date.getDate();

    // show the month and year in the heading, e.g. "December 2026"
    getElement("#month_year").textContent = `${monthNames[month]} ${year}`;

    // weekday of the 1st (0 = Sunday) and number of days in the month
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();  // day 0 of next month = last day of this month

    const table = getElement("#calendar");
    let row = document.createElement("tr");

    // empty cells before the 1st
    for (let i = 0; i < firstDay; i++) {
        row.appendChild(createCell(null, false));
    }

    // one cell per day; start a new row after each Saturday
    for (let day = 1; day <= daysInMonth; day++) {
        row.appendChild(createCell(day, day === today));

        if (row.children.length === 7) {
            table.appendChild(row);
            row = document.createElement("tr");
        }
    }

    // fill out the last week with empty cells
    if (row.children.length > 0) {
        while (row.children.length < 7) {
            row.appendChild(createCell(null, false));
        }
        table.appendChild(row);
    }
};

document.addEventListener("DOMContentLoaded", () => {
    displayCalendar(new Date());
});