# Commands 

## to start

npx expo start

npx expo start -c

npx expo start --tunnel

##  to change version

nvm list

nvm use 20

nvm use 18

## reinstall 

npm install

npx expo install

## reinstall total 

rm -rf node_modules
rm -rf .expo
rm -rf .expo-shared
rm -f package-lock.json yarn.lock

npm cache clean --force
npm install
npx expo start -c