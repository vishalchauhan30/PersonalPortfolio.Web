using System;
using System.Diagnostics;
using System.IO;
using System.Linq;
using System.Text;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using PersonalPortfolio.Web.Models;
using PersonalPortfolio.Web.Services;

// Locate webroot dynamically regardless of working directory
string baseDir = AppContext.BaseDirectory;
string curDir = Directory.GetCurrentDirectory();

string[] candidateRoots = new[]
{
    Path.Combine(curDir, "PersonalPortfolio.Web", "wwwroot"),
    Path.Combine(curDir, "wwwroot"),
    Path.Combine(baseDir, "wwwroot"),
    Path.Combine(baseDir, "..", "..", "..", "wwwroot"),
    Path.Combine(baseDir, "..", "..", "..", "PersonalPortfolio.Web", "wwwroot")
};

string resolvedWebRoot = candidateRoots
    .Select(Path.GetFullPath)
    .FirstOrDefault(Directory.Exists) ?? Path.Combine(curDir, "wwwroot");

var builder = WebApplication.CreateBuilder(new WebApplicationOptions
{
    Args = args,
    WebRootPath = resolvedWebRoot
});

// Configure local ports
builder.WebHost.UseUrls("http://localhost:5000");

// Services
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod();
    });
});

builder.Services.AddSingleton(PortfolioDataService.Instance);
builder.Services.AddSingleton(SqlSandboxService.Instance);

var app = builder.Build();

app.UseCors();
app.UseDefaultFiles();
app.UseStaticFiles();

// Endpoints
app.MapGet("/api/health", () => Results.Ok(new
{
    status = "Online",
    mode = "Self-Hosted Local Server (Zero-Hosting Required)",
    framework = ".NET 8.0 / ASP.NET Core",
    webRoot = resolvedWebRoot,
    timestamp = DateTime.UtcNow
}));

app.MapGet("/api/portfolio", (PortfolioDataService dataService) =>
{
    return Results.Ok(dataService.GetData());
});

app.MapPost("/api/sql/execute", async (SqlExecutionRequest req, SqlSandboxService sqlService) =>
{
    var result = await sqlService.ExecuteQueryAsync(req.Query);
    return Results.Ok(result);
});

app.MapGet("/api/resume/download", (PortfolioDataService dataService) =>
{
    var resumeMd = dataService.GenerateResumeMarkdown();
    var bytes = Encoding.UTF8.GetBytes(resumeMd);
    return Results.File(bytes, "text/markdown", "Resume_Vishal_Chauhan.md");
});

// Auto-launch browser on startup
app.Lifetime.ApplicationStarted.Register(() =>
{
    Console.WriteLine("=================================================================");
    Console.WriteLine("  🚀 Personal Portfolio Website is LIVE locally!");
    Console.WriteLine("  🌐 URL: http://localhost:5000");
    Console.WriteLine($"  📂 WebRoot: {resolvedWebRoot}");
    Console.WriteLine("  💡 Runs completely offline without cloud hosting or domain.");
    Console.WriteLine("=================================================================");

    try
    {
        Process.Start(new ProcessStartInfo("http://localhost:5000")
        {
            UseShellExecute = true
        });
    }
    catch
    {
        // Suppress browser launch exceptions in restricted environments
    }
});

app.Run();
