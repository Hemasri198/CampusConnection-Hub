// client/src/styles/GlobalStyle.js
import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle`
  :root {
    --primary-color: #4A90E2; /* A nice, modern blue */
    --primary-hover-color: #357ABD;
    --secondary-color: #50E3C2; /* A vibrant accent color */
    --background-color: #FDFDFD;
    --card-background-color: #FFFFFF;
    --text-color: #333333;
    --text-secondary-color: #555555;
    --white-color: #fff;
    --border-color: #DDDDDD;
    --shadow-color: rgba(0, 0, 0, 0.08);
  }

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen,
                 Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
    background-color: var(--background-color);
    color: var(--text-color);
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  h1, h2, h3 {
    font-weight: 600;
  }
`;

export default GlobalStyle;