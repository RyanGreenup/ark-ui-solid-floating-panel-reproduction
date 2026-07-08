# Reproduction of Ark UI Floating Panel Bug

## Usage

1. Run the reproduction

   ```sh
   pnpm install
   pnpm run dev
   ```

2. Click the two buttons
3. Uncomment the patch in [pnpm workspace](./pnpm-workspace.yaml)
4. `pnpm install`
5. `pnpm run dev`
6. Note the buttons trigger the Floating Panel
