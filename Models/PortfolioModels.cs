using System.Collections.Generic;
using System.Text.Json.Serialization;

namespace PersonalPortfolio.Web.Models
{
    public class PortfolioData
    {
        [JsonPropertyName("profile")]
        public ProfileModel Profile { get; set; } = new();

        [JsonPropertyName("skills")]
        public List<SkillItemModel> Skills { get; set; } = new();

        [JsonPropertyName("experience")]
        public List<ExperienceModel> Experience { get; set; } = new();

        [JsonPropertyName("projects")]
        public List<ProjectModel> Projects { get; set; } = new();

        [JsonPropertyName("services")]
        public List<ServiceModel> Services { get; set; } = new();

        [JsonPropertyName("sqlTemplates")]
        public List<SqlQueryTemplate> SqlTemplates { get; set; } = new();
    }

    public class ServiceModel
    {
        [JsonPropertyName("id")]
        public string Id { get; set; } = string.Empty;

        [JsonPropertyName("title")]
        public string Title { get; set; } = string.Empty;

        [JsonPropertyName("badge")]
        public string Badge { get; set; } = string.Empty;

        [JsonPropertyName("description")]
        public string Description { get; set; } = string.Empty;

        [JsonPropertyName("deliverables")]
        public List<string> Deliverables { get; set; } = new();
    }

    public class ProfileModel
    {
        [JsonPropertyName("name")]
        public string Name { get; set; } = string.Empty;

        [JsonPropertyName("title")]
        public string Title { get; set; } = string.Empty;

        [JsonPropertyName("yearsOfExperience")]
        public double YearsOfExperience { get; set; } = 4;

        [JsonPropertyName("photo")]
        public string Photo { get; set; } = "images/profile.jpg";

        [JsonPropertyName("tagline")]
        public string Tagline { get; set; } = string.Empty;

        [JsonPropertyName("location")]
        public string Location { get; set; } = string.Empty;

        [JsonPropertyName("email")]
        public string Email { get; set; } = string.Empty;

        [JsonPropertyName("phone")]
        public string Phone { get; set; } = string.Empty;

        [JsonPropertyName("linkedin")]
        public string Linkedin { get; set; } = string.Empty;

        [JsonPropertyName("github")]
        public string Github { get; set; } = string.Empty;

        [JsonPropertyName("summary")]
        public string Summary { get; set; } = string.Empty;

        [JsonPropertyName("metrics")]
        public List<MetricModel> Metrics { get; set; } = new();

        [JsonPropertyName("corePhilosophies")]
        public List<string> CorePhilosophies { get; set; } = new();
    }

    public class MetricModel
    {
        [JsonPropertyName("label")]
        public string Label { get; set; } = string.Empty;

        [JsonPropertyName("value")]
        public string Value { get; set; } = string.Empty;

        [JsonPropertyName("description")]
        public string Description { get; set; } = string.Empty;
    }

    public class SkillItemModel
    {
        [JsonPropertyName("name")]
        public string Name { get; set; } = string.Empty;

        [JsonPropertyName("category")]
        public string Category { get; set; } = string.Empty;

        [JsonPropertyName("level")]
        public int Level { get; set; } = 90;

        [JsonPropertyName("years")]
        public double Years { get; set; } = 4;

        [JsonPropertyName("icon")]
        public string Icon { get; set; } = string.Empty;

        [JsonPropertyName("description")]
        public string Description { get; set; } = string.Empty;

        [JsonPropertyName("tags")]
        public List<string> Tags { get; set; } = new();
    }

    public class ExperienceModel
    {
        [JsonPropertyName("period")]
        public string Period { get; set; } = string.Empty;

        [JsonPropertyName("title")]
        public string Title { get; set; } = string.Empty;

        [JsonPropertyName("company")]
        public string Company { get; set; } = string.Empty;

        [JsonPropertyName("location")]
        public string Location { get; set; } = string.Empty;

        [JsonPropertyName("type")]
        public string Type { get; set; } = string.Empty;

        [JsonPropertyName("summary")]
        public string Summary { get; set; } = string.Empty;

        [JsonPropertyName("achievements")]
        public List<string> Achievements { get; set; } = new();

        [JsonPropertyName("technologies")]
        public List<string> Technologies { get; set; } = new();
    }

    public class ProjectModel
    {
        [JsonPropertyName("id")]
        public string Id { get; set; } = string.Empty;

        [JsonPropertyName("title")]
        public string Title { get; set; } = string.Empty;

        [JsonPropertyName("tagline")]
        public string Tagline { get; set; } = string.Empty;

        [JsonPropertyName("category")]
        public string Category { get; set; } = string.Empty;

        [JsonPropertyName("flowNodes")]
        public List<string> FlowNodes { get; set; } = new();

        [JsonPropertyName("highlights")]
        public List<string> Highlights { get; set; } = new();

        [JsonPropertyName("problem")]
        public string Problem { get; set; } = string.Empty;

        [JsonPropertyName("solution")]
        public string Solution { get; set; } = string.Empty;

        [JsonPropertyName("techStack")]
        public List<string> TechStack { get; set; } = new();

        [JsonPropertyName("metrics")]
        public string Metrics { get; set; } = string.Empty;
    }

    public class SqlQueryTemplate
    {
        [JsonPropertyName("id")]
        public string Id { get; set; } = string.Empty;

        [JsonPropertyName("title")]
        public string Title { get; set; } = string.Empty;

        [JsonPropertyName("description")]
        public string Description { get; set; } = string.Empty;

        [JsonPropertyName("query")]
        public string Query { get; set; } = string.Empty;
    }

    public class SqlExecutionRequest
    {
        [JsonPropertyName("query")]
        public string Query { get; set; } = string.Empty;
    }

    public class SqlExecutionResponse
    {
        [JsonPropertyName("success")]
        public bool Success { get; set; }

        [JsonPropertyName("columns")]
        public List<string> Columns { get; set; } = new();

        [JsonPropertyName("rows")]
        public List<List<object?>> Rows { get; set; } = new();

        [JsonPropertyName("rowCount")]
        public int RowCount { get; set; }

        [JsonPropertyName("executionTimeMs")]
        public double ExecutionTimeMs { get; set; }

        [JsonPropertyName("errorMessage")]
        public string? ErrorMessage { get; set; }
    }
}
