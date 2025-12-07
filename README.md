# create nx workspace
npx create-nx-workspace@latest nx-spa-app

# add react
npx nx add @nx/react

# create react projects
# create login microfrontend
npx nx g @nx/react:app app/login --routing --dry-run=false

# create dashboard microfrontend
npx nx g @nx/react:app app/dashboard --routing --dry-run=false

# create product microfrontend
npx nx g @nx/react:app app/products --routing --dry-run=false 

# create shell microfrontend
npx nx g @nx/react:app app/shell --routing --dry-run=false

cd into app

# convert shell microfrontend into host: (use bundler as rspack)
npx nx g @nx/react:host shell --remotes=login,dashboard,products 

# convert dashboard, product and login as remote
npx nx g @nx/react:remote dashboard --host=shell
npx nx g @nx/react:remote products --host=shell
npx nx g @nx/react:remote login --host=shell

# run all the microfrontends
nx run-many --target=serve --projects=shell,login,dashboard,products --parallel

# creating UI library
npx nx g @nx/react:library packages/ui --unitTestRunner=vitest --bundler=none

