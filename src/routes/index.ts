import { Application } from "express";
import { AuthRoute } from "./authRoute";
import { StudentRoute } from "./studentRoute";
import { TeacherRoute } from "./teacherRoute";
import { ArtificialIntelligenceRoute } from "./artificialIntelligenceRoute";
import { CodeRunnerRoute } from "./codeRunnerRoute";
import { CodeAnalyzerPythonRoute } from "./codeAnalyzerPythonRoute";

// Class for routes
export class Routes {
    // Vars private
    private authRoute: AuthRoute;
    private studentRoute: StudentRoute;
    private teacherRoute: TeacherRoute;
    private artificialIntelligenceRoute: ArtificialIntelligenceRoute;
    private codeRunnerRoute: CodeRunnerRoute;
    private codeAnalyzerPythonRoute: CodeAnalyzerPythonRoute;

    // Constructor
    constructor() {
        // Instance routes
        this.authRoute = new AuthRoute();
        this.studentRoute = new StudentRoute();
        this.teacherRoute = new TeacherRoute();
        this.artificialIntelligenceRoute = new ArtificialIntelligenceRoute();
        this.codeRunnerRoute = new CodeRunnerRoute();
        this.codeAnalyzerPythonRoute = new CodeAnalyzerPythonRoute();
    }
    
    // Routes api
    public routesApi(app: Application): Application {
        // Routes
        this.authRoute.routesAuth();
        this.studentRoute.routesStudent();
        this.teacherRoute.routesTeacher();
        this.artificialIntelligenceRoute.routesArtificialIntelligence();
        this.codeRunnerRoute.routesCodeRunner();
        this.codeAnalyzerPythonRoute.routesCodeAnalyzerPython();
        // Use routes
        app.use("/api/v1", this.authRoute.router);
        app.use("/api/v1", this.studentRoute.router);
        app.use("/api/v1", this.teacherRoute.router);
        app.use("/api/v1", this.artificialIntelligenceRoute.router);
        app.use("/api/v1", this.codeRunnerRoute.router);
        app.use("/api/v1", this.codeAnalyzerPythonRoute.router);
        // Return app
        return app;
    }
}