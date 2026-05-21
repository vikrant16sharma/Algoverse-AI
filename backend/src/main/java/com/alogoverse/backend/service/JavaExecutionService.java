package com.alogoverse.backend.service;

import org.springframework.stereotype.Service;

import java.io.*;
import java.nio.file.Files;
import java.nio.file.Path;

@Service
public class JavaExecutionService {

    public String executeJavaCode(String code,Object testCases) {

        try {

            Path tempDir =
                    Files.createTempDirectory("algoverse");

            File javaFile =
                    new File(tempDir.toFile(), "Main.java");

            FileWriter writer =
                    new FileWriter(javaFile);

            writer.write(code);

            writer.close();

            File dockerfile =
                    new File(tempDir.toFile(), "Dockerfile");

            FileWriter dockerWriter =
                    new FileWriter(dockerfile);

            dockerWriter.write("""
                    FROM eclipse-temurin:17 
                    WORKDIR /app
                    COPY Main.java .
                    RUN javac Main.java
                    CMD ["java", "Main"]
                    """);

            dockerWriter.close();

            String imageName =
                    "algoverse-java-" + System.currentTimeMillis();

            Process buildProcess =
                    new ProcessBuilder(
                            "docker",
                            "build",
                            "-t",
                            imageName,
                            tempDir.toString()
                    ).start();

            buildProcess.waitFor();

            String line;

            if (buildProcess.exitValue() != 0) {

                BufferedReader errorReader =
                        new BufferedReader(
                                new InputStreamReader(
                                        buildProcess.getErrorStream()
                                )
                        );

                StringBuilder errors =
                        new StringBuilder();

                while ((line = errorReader.readLine()) != null) {

                    errors.append(line).append("\n");
                }

                return "Docker Build Failed:\n"
                        + errors;
            }


            ProcessBuilder runBuilder =
                    new ProcessBuilder(
                            "docker",
                            "run",
                            "--rm",
                            "-i",
                            imageName
                    );

            Process runProcess =
                    runBuilder.start();

            BufferedWriter inputWriter =
                    new BufferedWriter(
                            new OutputStreamWriter(
                                    runProcess.getOutputStream()
                            )
                    );

            inputWriter.write("5 7");

            inputWriter.flush();

            inputWriter.close();
            boolean finished =
                    runProcess.waitFor(
                            2,
                            java.util.concurrent.TimeUnit.SECONDS
                    );

            if (!finished) {

                runProcess.destroy();

                return "Time Limit Exceeded";
            }

            BufferedReader outputReader =
                    new BufferedReader(
                            new InputStreamReader(
                                    runProcess.getInputStream()
                            )
                    );

            BufferedReader errorReader =
                    new BufferedReader(
                            new InputStreamReader(
                                    runProcess.getErrorStream()
                            )
                    );

            StringBuilder output =
                    new StringBuilder();

            StringBuilder errors =
                    new StringBuilder();

            while ((line = outputReader.readLine()) != null) {

                output.append(line).append("\n");
            }

            while ((line = errorReader.readLine()) != null) {

                errors.append(line).append("\n");
            }

            if (!errors.isEmpty()) {

                return "Runtime Error:\n"
                        + errors;
            }

            return output.toString();

        }
        catch (Exception e) {

            return "Execution Error:\n"
                    + e.getMessage();
        }
    }
}