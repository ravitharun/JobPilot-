
# # Stage 1: Build Spring Boot application
# FROM eclipse-temurin:17-jdk AS build

# WORKDIR /app

# COPY . .

# RUN chmod +x gradlew
# RUN ./gradlew clean bootJar --no-daemon


# # Stage 2: Run application with Chrome
# FROM eclipse-temurin:17-jre

# WORKDIR /app

# # Install required packages
# RUN apt-get update && apt-get install -y \
#     wget \
#     gnupg \
#     ca-certificates \
#     && rm -rf /var/lib/apt/lists/*

# # Download and correctly convert Google's signing key
# RUN wget -qO- https://dl.google.com/linux/linux_signing_key.pub \
#     | gpg --dearmor -o /usr/share/keyrings/google-chrome.gpg

# # Add Google Chrome repository and install Chrome
# RUN echo "deb [arch=amd64 signed-by=/usr/share/keyrings/google-chrome.gpg] https://dl.google.com/linux/chrome/deb/ stable main" \
#     > /etc/apt/sources.list.d/google-chrome.list \
#     && apt-get update \
#     && apt-get install -y --no-install-recommends google-chrome-stable \
#     && rm -rf /var/lib/apt/lists/*

# # Copy application JAR
# COPY --from=build /app/build/libs/*.jar app.jar

# # Start Spring Boot
# ENTRYPOINT ["sh", "-c", "java -Dserver.port=${PORT:-8080} -jar app.jar"]

# Stage 1: Build Spring Boot application
FROM eclipse-temurin:17-jdk AS build

WORKDIR /app

COPY . .

RUN chmod +x gradlew
RUN ./gradlew clean bootJar --no-daemon


# Stage 2: Runtime
FROM eclipse-temurin:17-jre

WORKDIR /app

# Install Chrome dependencies
RUN apt-get update && apt-get install -y --no-install-recommends \
    wget \
    gnupg \
    ca-certificates \
    fonts-liberation \
    && rm -rf /var/lib/apt/lists/*

# Add Google Chrome repository
RUN wget -qO- https://dl.google.com/linux/linux_signing_key.pub \
    | gpg --dearmor -o /usr/share/keyrings/google-chrome.gpg

RUN echo "deb [arch=amd64 signed-by=/usr/share/keyrings/google-chrome.gpg] https://dl.google.com/linux/chrome/deb/ stable main" \
    > /etc/apt/sources.list.d/google-chrome.list \
    && apt-get update \
    && apt-get install -y --no-install-recommends google-chrome-stable \
    && rm -rf /var/lib/apt/lists/*

# Verify Chrome installation
RUN google-chrome --version

# Copy Spring Boot application
COPY --from=build /app/build/libs/*.jar app.jar

# JVM memory configuration
ENV JAVA_TOOL_OPTIONS="-Xms64m -Xmx192m -XX:MaxMetaspaceSize=96m -XX:ReservedCodeCacheSize=32m -XX:+UseSerialGC"

# Start application
ENTRYPOINT ["sh", "-c", "java -Dserver.port=${PORT:-8080} -jar app.jar"]
