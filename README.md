# MacroSwap

MacroSwap is a cross-platform Expo app for Android and iOS. A user enters a food like `chicken`, and the app suggests alternatives ranked by protein similarity, calories, fat, category, and practical use.

## Run it

```bash
npm install
npm run start
```

Then open it with Expo Go on your phone, or run it in an Android/iOS simulator.

## Nutrition accuracy

The app currently ships with a small starter dataset in `src/data/foods.ts`, using approximate cooked-food nutrition per 100 g. For production, use USDA FoodData Central as the source of truth: https://fdc.nal.usda.gov/api-guide.html

The file `src/services/usda.ts` shows how to call FoodData Central during local prototyping. For an App Store / Play Store release, put the USDA key on your own backend instead of inside the mobile app, then have MacroSwap call your backend. That lets you cache verified foods, keep the key private, and normalize nutrition records before showing them to users.

Local prototype only:

```bash
EXPO_PUBLIC_FDC_API_KEY=your_key_here
```

Use `searchUsdaFoods(query, process.env.EXPO_PUBLIC_FDC_API_KEY ?? "")` where you want live verified results while testing.

## Next features

- Barcode scan for packaged foods.
- Region-aware food names like chana, paneer, dal, and soya chunks.
- User goal filters for high protein, low calorie, vegetarian, vegan, or budget.
- Saved swaps and weekly meal planning.
- Backend cache for verified nutrition records.
