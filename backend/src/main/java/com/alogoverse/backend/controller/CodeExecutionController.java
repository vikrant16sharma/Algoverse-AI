package com.alogoverse.backend.controller;
import com.alogoverse.backend.service.JavaExecutionService;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/code")
@CrossOrigin("*")
public class CodeExecutionController {

    private final JavaExecutionService
            javaExecutionService;

    public CodeExecutionController(
            JavaExecutionService javaExecutionService
    ) {
        this.javaExecutionService =
                javaExecutionService;
    }
    @PostMapping("/run")
    public Map<String, String> runCode(
            @RequestBody Map<String, String> request
    ) {

        String code = request.get("code");
        String language = request.get("language");
        Object testCases =
                request.get("testCases");
        Map<String, String> response =
                new HashMap<>();

        String output =
                javaExecutionService.executeJavaCode(code,testCases);

        response.put("output", output);

        response.put(
                "receivedCode",
                code
        );

        return response;
    }
}