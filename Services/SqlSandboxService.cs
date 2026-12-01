using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Threading.Tasks;
using Microsoft.Data.Sqlite;
using PersonalPortfolio.Web.Models;

namespace PersonalPortfolio.Web.Services
{
    public class SqlSandboxService : IDisposable
    {
        private static SqlSandboxService? _instance;
        public static SqlSandboxService Instance => _instance ??= new SqlSandboxService();

        private readonly SqliteConnection _connection;
        private bool _isInitialized;

        public SqlSandboxService()
        {
            _connection = new SqliteConnection("Data Source=WebPortfolioDb;Mode=Memory;Cache=Shared");
            _connection.Open();
            InitializeDatabase();
        }

        private void InitializeDatabase()
        {
            if (_isInitialized) return;

            using var cmd = _connection.CreateCommand();
            cmd.CommandText = @"
                CREATE TABLE IF NOT EXISTS Departments (
                    DepartmentId INTEGER PRIMARY KEY,
                    DepartmentName TEXT NOT NULL,
                    Budget REAL,
                    Location TEXT
                );

                CREATE TABLE IF NOT EXISTS Employees (
                    EmployeeId INTEGER PRIMARY KEY,
                    FirstName TEXT NOT NULL,
                    LastName TEXT NOT NULL,
                    Title TEXT,
                    DepartmentId INTEGER,
                    ManagerId INTEGER,
                    Salary REAL,
                    HireDate TEXT,
                    FOREIGN KEY(DepartmentId) REFERENCES Departments(DepartmentId),
                    FOREIGN KEY(ManagerId) REFERENCES Employees(EmployeeId)
                );

                CREATE TABLE IF NOT EXISTS Customers (
                    CustomerId INTEGER PRIMARY KEY,
                    CustomerName TEXT NOT NULL,
                    ContactEmail TEXT,
                    City TEXT,
                    Country TEXT,
                    CreditLimit REAL
                );

                CREATE TABLE IF NOT EXISTS Products (
                    ProductId INTEGER PRIMARY KEY,
                    ProductName TEXT NOT NULL,
                    Category TEXT,
                    UnitPrice REAL,
                    CostPrice REAL,
                    UnitsInStock INTEGER
                );

                CREATE TABLE IF NOT EXISTS Orders (
                    OrderId INTEGER PRIMARY KEY,
                    CustomerId INTEGER,
                    SalesPersonId INTEGER,
                    OrderDate TEXT,
                    Status TEXT,
                    TotalAmount REAL,
                    FOREIGN KEY(CustomerId) REFERENCES Customers(CustomerId),
                    FOREIGN KEY(SalesPersonId) REFERENCES Employees(EmployeeId)
                );

                CREATE TABLE IF NOT EXISTS OrderItems (
                    OrderItemId INTEGER PRIMARY KEY AUTOINCREMENT,
                    OrderId INTEGER,
                    ProductId INTEGER,
                    Quantity INTEGER,
                    UnitPrice REAL,
                    Discount REAL,
                    FOREIGN KEY(OrderId) REFERENCES Orders(OrderId),
                    FOREIGN KEY(ProductId) REFERENCES Products(ProductId)
                );

                CREATE TABLE IF NOT EXISTS AuditLogs (
                    LogId INTEGER PRIMARY KEY AUTOINCREMENT,
                    Timestamp TEXT,
                    ActionName TEXT,
                    Endpoint TEXT,
                    DurationMs INTEGER,
                    StatusCode INTEGER,
                    IpAddress TEXT
                );

                -- Seed Departments
                INSERT OR IGNORE INTO Departments VALUES (1, 'Engineering', 450000.0, 'Floor 4, Wing A');
                INSERT OR IGNORE INTO Departments VALUES (2, 'Finance & Payments', 320000.0, 'Floor 3, Wing B');
                INSERT OR IGNORE INTO Departments VALUES (3, 'Enterprise Sales', 500000.0, 'Floor 2, Wing C');
                INSERT OR IGNORE INTO Departments VALUES (4, 'Client Success', 180000.0, 'Floor 2, Wing A');

                -- Seed Employees
                INSERT OR IGNORE INTO Employees VALUES (101, 'Vikram', 'Sharma', 'VP of Engineering', 1, NULL, 160000.0, '2019-01-15');
                INSERT OR IGNORE INTO Employees VALUES (102, 'Priya', 'Nair', 'Lead Architect (.NET)', 1, 101, 125000.0, '2020-03-01');
                INSERT OR IGNORE INTO Employees VALUES (103, 'Rahul', 'Verma', 'Senior .NET Full-Stack Dev', 1, 102, 95000.0, '2021-06-10');
                INSERT OR IGNORE INTO Employees VALUES (104, 'Ananya', 'Patel', 'Frontend Lead (Angular)', 1, 102, 92000.0, '2021-08-15');
                INSERT OR IGNORE INTO Employees VALUES (105, 'Siddharth', 'Mehta', 'VP of Sales', 3, NULL, 150000.0, '2019-05-20');
                INSERT OR IGNORE INTO Employees VALUES (106, 'Neha', 'Gupta', 'Senior Account Executive', 3, 105, 88000.0, '2022-01-10');
                INSERT OR IGNORE INTO Employees VALUES (107, 'Arjun', 'Rao', 'Enterprise Sales Director', 3, 105, 110000.0, '2020-11-05');
                INSERT OR IGNORE INTO Employees VALUES (108, 'Kavita', 'Joshi', 'Head of Finance', 2, NULL, 135000.0, '2019-09-12');

                -- Seed Customers
                INSERT OR IGNORE INTO Customers VALUES (1, 'Alpha Corp International', 'orders@alphacorp.com', 'London', 'UK', 75000.0);
                INSERT OR IGNORE INTO Customers VALUES (2, 'Nexus FinTech Labs', 'billing@nexusfin.io', 'New York', 'USA', 120000.0);
                INSERT OR IGNORE INTO Customers VALUES (3, 'Starlight Logistics GmbH', 'ops@starlight.de', 'Berlin', 'Germany', 50000.0);
                INSERT OR IGNORE INTO Customers VALUES (4, 'Zenith Healthcare Asia', 'procure@zenithhealth.sg', 'Singapore', 'Singapore', 90000.0);
                INSERT OR IGNORE INTO Customers VALUES (5, 'Apex Cloud Dynamics', 'accounts@apexcloud.com', 'San Francisco', 'USA', 110000.0);

                -- Seed Products
                INSERT OR IGNORE INTO Products VALUES (201, 'Enterprise Cloud Gateway', 'Software', 4500.0, 1800.0, 150);
                INSERT OR IGNORE INTO Products VALUES (202, 'Real-time Telemetry Station', 'Hardware', 12000.0, 6500.0, 35);
                INSERT OR IGNORE INTO Products VALUES (203, 'Angular Dashboard Pro Suite', 'Software', 1500.0, 400.0, 500);
                INSERT OR IGNORE INTO Products VALUES (204, 'WPF Industrial HMI Terminal', 'Hardware', 8500.0, 4800.0, 42);
                INSERT OR IGNORE INTO Products VALUES (205, 'High-Throughput SQL Accelerator', 'Database', 3800.0, 1200.0, 200);
                INSERT OR IGNORE INTO Products VALUES (206, 'Secured Payment Router', 'FinTech', 6200.0, 2600.0, 80);

                -- Seed Orders
                INSERT OR IGNORE INTO Orders VALUES (1001, 1, 106, '2024-01-10', 'Delivered', 16500.0);
                INSERT OR IGNORE INTO Orders VALUES (1002, 2, 107, '2024-01-18', 'Delivered', 24400.0);
                INSERT OR IGNORE INTO Orders VALUES (1003, 3, 106, '2024-02-04', 'Delivered', 8500.0);
                INSERT OR IGNORE INTO Orders VALUES (1004, 1, 107, '2024-02-28', 'Delivered', 19000.0);
                INSERT OR IGNORE INTO Orders VALUES (1005, 4, 106, '2024-03-15', 'Delivered', 32000.0);
                INSERT OR IGNORE INTO Orders VALUES (1006, 5, 107, '2024-04-02', 'Delivered', 45000.0);
                INSERT OR IGNORE INTO Orders VALUES (1007, 2, 106, '2024-04-20', 'Shipped', 18600.0);
                INSERT OR IGNORE INTO Orders VALUES (1008, 1, 107, '2024-05-12', 'Processing', 12000.0);

                -- Seed OrderItems
                INSERT OR IGNORE INTO OrderItems (OrderId, ProductId, Quantity, UnitPrice, Discount) VALUES
                (1001, 201, 2, 4500.0, 0.0),
                (1001, 205, 2, 3750.0, 0.05),
                (1002, 202, 2, 12000.0, 0.0),
                (1002, 203, 1, 1500.0, 0.1),
                (1003, 204, 1, 8500.0, 0.0),
                (1004, 201, 2, 4500.0, 0.0),
                (1004, 204, 1, 8500.0, 0.0),
                (1004, 203, 2, 1500.0, 0.0),
                (1005, 202, 2, 12000.0, 0.0),
                (1005, 204, 1, 8000.0, 0.05),
                (1006, 206, 5, 6200.0, 0.0),
                (1006, 205, 4, 3500.0, 0.05),
                (1007, 206, 3, 6200.0, 0.0),
                (1008, 202, 1, 12000.0, 0.0);

                -- Seed AuditLogs
                INSERT OR IGNORE INTO AuditLogs (Timestamp, ActionName, Endpoint, DurationMs, StatusCode, IpAddress) VALUES
                ('2024-05-15 08:32:10', 'AuthenticateUser', '/api/v1/auth/login', 45, 200, '192.168.1.45'),
                ('2024-05-15 08:33:02', 'GetReconciliationBatch', '/api/v1/reconciliation/batches/1004', 115, 200, '192.168.1.45'),
                ('2024-05-15 08:34:15', 'ExecuteTelemetrySync', '/api/v1/telemetry/sync', 280, 200, '10.0.0.12'),
                ('2024-05-15 08:35:40', 'GenerateReport', '/api/v1/analytics/financial-report', 420, 200, '192.168.1.88'),
                ('2024-05-15 08:36:12', 'ProcessPaymentBatch', '/api/v1/payments/process-bulk', 890, 200, '10.0.0.99'),
                ('2024-05-15 08:38:00', 'UpdateStockLevels', '/api/v1/inventory/batch-update', 92, 200, '10.0.0.12'),
                ('2024-05-15 08:39:18', 'ExportAuditLog', '/api/v1/compliance/export', 1450, 200, '192.168.1.10'),
                ('2024-05-15 08:41:22', 'GetCustomerLedger', '/api/v1/ledger/customer/2', 84, 200, '192.168.1.55');
            ";
            cmd.ExecuteNonQuery();
            _isInitialized = true;
        }

        public async Task<SqlExecutionResponse> ExecuteQueryAsync(string sql)
        {
            var sw = Stopwatch.StartNew();
            var response = new SqlExecutionResponse();

            if (string.IsNullOrWhiteSpace(sql))
            {
                response.Success = false;
                response.ErrorMessage = "Query string cannot be empty.";
                return response;
            }

            try
            {
                await Task.Run(() =>
                {
                    using var cmd = _connection.CreateCommand();
                    cmd.CommandText = sql;

                    using var reader = cmd.ExecuteReader();
                    
                    for (int i = 0; i < reader.FieldCount; i++)
                    {
                        response.Columns.Add(reader.GetName(i));
                    }

                    int count = 0;
                    while (reader.Read())
                    {
                        var row = new List<object?>();
                        for (int i = 0; i < reader.FieldCount; i++)
                        {
                            row.Add(reader.IsDBNull(i) ? null : reader.GetValue(i));
                        }
                        response.Rows.Add(row);
                        count++;
                        if (count >= 100) break; // Limit rows for UI responsiveness
                    }

                    sw.Stop();
                    response.Success = true;
                    response.RowCount = count;
                    response.ExecutionTimeMs = Math.Round(sw.Elapsed.TotalMilliseconds, 2);
                });
            }
            catch (Exception ex)
            {
                sw.Stop();
                response.Success = false;
                response.ErrorMessage = ex.Message;
                response.ExecutionTimeMs = Math.Round(sw.Elapsed.TotalMilliseconds, 2);
            }

            return response;
        }

        public void Dispose()
        {
            _connection?.Dispose();
        }
    }
}
