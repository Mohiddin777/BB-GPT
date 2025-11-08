BB-GPT Full Source
==================

Instructions:
1. Unzip project into a folder (e.g., C:\Projects\BB-GPT)
2. Install dependencies:
   npm install
3. Build:
   npm run build
4. Ensure firebase CLI is logged in and project is selected:
   firebase use --add (choose the-bb-biryani-house)
5. Set OpenAI key for functions:
   firebase functions:config:set openai.key="YOUR_OPENAI_API_KEY"
6. Deploy:
   firebase deploy
