using System;
using System.IO;
using System.Text.Json;
using PersonalPortfolio.Web.Models;

namespace PersonalPortfolio.Web.Services
{
    public class PortfolioDataService
    {
        private static PortfolioDataService? _instance;
        public static PortfolioDataService Instance => _instance ??= new PortfolioDataService();

        private PortfolioData? _cachedData;

        public PortfolioData GetData()
        {
            if (_cachedData != null)
                return _cachedData;

            string[] candidatePaths = new[]
            {
                Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "portfolio_data.json"),
                Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "..", "portfolio_data.json"),
                Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "..", "..", "portfolio_data.json"),
                Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "..", "..", "..", "portfolio_data.json"),
                Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "..", "..", "..", "..", "portfolio_data.json"),
                Path.Combine(Directory.GetCurrentDirectory(), "portfolio_data.json")
            };

            foreach (var path in candidatePaths)
            {
                try
                {
                    var fullPath = Path.GetFullPath(path);
                    if (File.Exists(fullPath))
                    {
                        var json = File.ReadAllText(fullPath);
                        var data = JsonSerializer.Deserialize<PortfolioData>(json, new JsonSerializerOptions
                        {
                            PropertyNameCaseInsensitive = true
                        });
                        if (data != null)
                        {
                            _cachedData = data;
                            return _cachedData;
                        }
                    }
                }
                catch
                {
                    // Continue checking other candidates
                }
            }

            _cachedData = CreateDefaultData();
            return _cachedData;
        }

        public string GenerateResumeMarkdown()
        {
            var data = GetData();
            var p = data.Profile;

            var sb = new System.Text.StringBuilder();
            sb.AppendLine($"# {p.Name}");
            sb.AppendLine($"**{p.Title}** | {p.YearsOfExperience}+ Years Experience");
            sb.AppendLine($"Location: {p.Location} | Email: {p.Email} | Phone: {p.Phone}");
            sb.AppendLine($"LinkedIn: {p.Linkedin} | GitHub: {p.Github}");
            sb.AppendLine();
            sb.AppendLine("## Professional Summary");
            sb.AppendLine(p.Summary);
            sb.AppendLine();

            sb.AppendLine("## Technical Competencies");
            foreach (var skill in data.Skills)
            {
                sb.AppendLine($"- **{skill.Name}** ({skill.Level}%): {skill.Description} (Tags: {string.Join(", ", skill.Tags)})");
            }
            sb.AppendLine();

            sb.AppendLine("## Professional Experience");
            foreach (var exp in data.Experience)
            {
                sb.AppendLine($"### {exp.Title} — {exp.Company}");
                sb.AppendLine($"*{exp.Period} | {exp.Location}*");
                sb.AppendLine(exp.Summary);
                foreach (var ach in exp.Achievements)
                {
                    sb.AppendLine($"  - {ach}");
                }
                sb.AppendLine($"**Technologies:** {string.Join(" | ", exp.Technologies)}");
                sb.AppendLine();
            }

            sb.AppendLine("## Enterprise Projects");
            foreach (var prj in data.Projects)
            {
                sb.AppendLine($"### {prj.Title}");
                sb.AppendLine($"*{prj.Tagline}*");
                sb.AppendLine($"**Problem:** {prj.Problem}");
                sb.AppendLine($"**Solution:** {prj.Solution}");
                sb.AppendLine($"**Impact:** {prj.Metrics}");
                sb.AppendLine($"**Stack:** {string.Join(" • ", prj.TechStack)}");
                sb.AppendLine();
            }

            return sb.ToString();
        }

        private PortfolioData CreateDefaultData()
        {
            return new PortfolioData
            {
                Profile = new ProfileModel
                {
                    Name = "Vishal Chauhan",
                    Title = "Software Engineer (.NET | Angular | WPF | SQL Server)",
                    YearsOfExperience = 4,
                    Tagline = "Building reliable WPF desktop applications, modern Angular web interfaces, scalable .NET APIs, and optimized SQL Server databases.",
                    Email = "developer.dotnet@example.com",
                    Phone = "+91 9725095241",
                    Location = "Vadodara, Gujarat, India"
                }
            };
        }
    }
}
