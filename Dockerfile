FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /workspace
COPY pom.xml .
COPY src ./src
RUN mvn -B -DskipTests package

FROM eclipse-temurin:21-jre
WORKDIR /app
RUN groupadd --system jobhub && useradd --system --gid jobhub --home-dir /app jobhub
COPY --from=build --chown=jobhub:jobhub /workspace/target/*.jar /app/app.jar
USER jobhub
EXPOSE 8080
ENTRYPOINT ["java", "-XX:MaxRAMPercentage=75", "-jar", "/app/app.jar"]
