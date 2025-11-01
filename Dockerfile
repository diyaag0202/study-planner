# Use lightweight web server
FROM nginx:alpine

# Copy all files to the default nginx directory
COPY . /usr/share/nginx/html

# Expose port
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
