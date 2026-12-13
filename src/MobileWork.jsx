import { useState } from "react";
import DreamTeamLinks from "./DreamTeamLinks";
import { github } from "./projects";
import { useThemeStore } from "./Store/useStore";

const habits = [
  ["Read", 1, 1, 0, 1, 1, 0, 1],
  ["Run", 0, 1, 0, 1, 0, 1, 0],
  ["Stretch", 1, 1, 1, 1, 0, 1, 1],
];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function TableDemo() {
  const [expanded, setExpanded] = useState(true);
  return (
    <div className="table-demo" tabIndex={0} role="region" aria-label="Scrollable weekly habit example">
      <table>
        <caption>Habit completions · sample week</caption>
        <thead>
          <tr><th scope="col">Habit</th>{days.map(day => <th key={day} scope="col">{day}</th>)}</tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">
              <button type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
                {expanded ? "−" : "+"} Daily habits
              </button>
            </th>
            {days.map((day, i) => <td key={day}>{habits.reduce((sum, row) => sum + row[i + 1], 0)} / {habits.length}</td>)}
          </tr>
          {expanded && habits.map(([name, ...values]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              {values.map((done, i) => <td key={days[i]}>{done ? "Done" : "Missed"}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function MobileWork() {
  const dark = useThemeStore(state => state.isDark);
  return (
    <div className={dark ? "dark" : ""}>
      <div className="portfolio-shell">
        <main className="mobile-work section-content">
          <nav aria-label="Portfolio"><a href="/">← Pranil Shrestha</a><a href="/#contact">Contact me ↗</a></nav>
          <p className="eyebrow">Tilottama · Near Butwal, Nepal</p>
          <h1>React Native developer in Nepal</h1>
          <p>I’m Pranil Shrestha. I build Android and iOS apps with React Native. My projects range from a full-stack fantasy cricket platform to reusable components for other app developers.</p>
          <section id="dream-team">
            <p className="eyebrow">01 / Dream-Team</p>
            <h2>How does a cricket scorecard become fantasy points?</h2>
            <p>I adapted the squad management system from Fantasy Premier League (FPL) for cricket. I built the mobile app with React Native and Expo, and the API with NestJS, Drizzle ORM and PostgreSQL.</p>
            <p>Organizers can set scoring weights, transfer limits and a captain multiplier for each tournament. Scorers can keep recording play offline and sync when the connection returns. The API uses official match statistics to calculate fantasy points for the starting lineup.</p>
            <p>One detail matters when a captain scores zero. If the captain played, the vice-captain gets no bonus. If the captain sat out, the multiplier passes to the vice-captain.</p>
            <p>Managers can switch starters and change captains between fixtures for free. Bringing in a player from outside the squad uses a transfer from the tournament allowance.</p>
            <DreamTeamLinks />
          </section>
          <section>
            <p className="eyebrow">02 / Habitopia</p>
            <h2>How do you show progress beyond a streak?</h2>
            <p>Miss a single day and a streak can drop to zero. In Habitopia, the weekly chart still shows the days you completed a habit. A calendar heatmap makes longer patterns visible, and reminders help you plan the next check-in.</p>
            <p>The app uses Zustand to manage state and MMKV to save data on the device. The repository includes tests for the streak calculations.</p>
            <a className="text-link" href={github + "/Habitopia"}>Explore Habitopia on GitHub ↗</a>
          </section>
          <section>
            <p className="eyebrow">03 / Sticky data table</p>
            <h2>How do you fit a wide table on a phone?</h2>
            <p>When the labels scroll out of sight, it’s easy to lose track of which numbers belong to which row. My React Native component lets developers pin columns, group related rows and show totals.</p>
            <p>Try this browser example of the same interaction. Scroll sideways to see the weekend and select “Daily habits” to collapse or expand the breakdown.</p>
            <TableDemo />
            <a className="text-link" href={github + "/rn-data-table"}>View the React Native component on GitHub ↗</a>
          </section>
          <section>
            <p className="eyebrow">04 / Native Google sign-in</p>
            <h2>One Expo sign-in flow for two platforms</h2>
            <p>My Expo module uses Credential Manager on Android and the Google Sign-In SDK on iOS. The app calls the same function on either platform and sends the returned ID token to its backend for verification.</p>
            <p>The module requires a development or production build and supports iOS 16.4 and later. It won’t run in Expo Go or a web browser.</p>
            <a className="text-link" href={github + "/native-google-auth"}>Read the setup guide on GitHub ↗</a>
          </section>
          <section>
            <h2>Have a mobile app in mind?</h2>
            <p>Tell me who will use it, which platforms you need and what you want people to be able to do first.</p>
            <a className="button button-primary" href="/#contact">Discuss your app →</a>
          </section>
        </main>
      </div>
    </div>
  );
}
