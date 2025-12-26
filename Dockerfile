# 1. Use Node image
FROM node:18-alpine

# 2. Set working directory
WORKDIR /app

# 3. Copy package files
COPY package*.json ./

# 4. Install dependencies
RUN npm install

# 5. Copy app source
COPY . .

# 6. Build React app
RUN npm run build

# 7. Install serve to run the app
RUN npm install -g serve

# 8. Expose port
EXPOSE 3000

# 9. Serve build folder
CMD ["serve", "-s", "build", "-l", "3000"]
