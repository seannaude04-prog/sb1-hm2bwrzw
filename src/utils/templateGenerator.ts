export interface GeneratedTemplate {
  code: string;
  template: string;
}

const templates = {
  portfolio: (description: string) => `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Portfolio</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
        .hero { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 100px 20px; text-align: center; }
        .hero h1 { font-size: 3em; margin-bottom: 20px; }
        .hero p { font-size: 1.2em; max-width: 600px; margin: 0 auto 30px; opacity: 0.9; }
        .btn { display: inline-block; padding: 12px 30px; background: white; color: #667eea; text-decoration: none; border-radius: 30px; font-weight: bold; transition: transform 0.3s; }
        .btn:hover { transform: translateY(-2px); }
        .section { padding: 80px 20px; max-width: 1200px; margin: 0 auto; }
        .gallery { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px; margin-top: 40px; }
        .card { background: white; border-radius: 10px; overflow: hidden; box-shadow: 0 5px 15px rgba(0,0,0,0.1); transition: transform 0.3s; }
        .card:hover { transform: translateY(-5px); }
        .card-img { width: 100%; height: 200px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); }
        .card-content { padding: 20px; }
        .card h3 { margin-bottom: 10px; color: #667eea; }
        footer { background: #2d3748; color: white; text-align: center; padding: 40px 20px; }
    </style>
</head>
<body>
    <div class="hero">
        <h1>Creative Portfolio</h1>
        <p>${description}</p>
        <a href="#work" class="btn">View My Work</a>
    </div>

    <div class="section" id="work">
        <h2 style="text-align: center; margin-bottom: 20px; font-size: 2.5em;">Featured Projects</h2>
        <div class="gallery">
            <div class="card">
                <div class="card-img"></div>
                <div class="card-content">
                    <h3>Project One</h3>
                    <p>Amazing project showcasing creative design and development skills.</p>
                </div>
            </div>
            <div class="card">
                <div class="card-img"></div>
                <div class="card-content">
                    <h3>Project Two</h3>
                    <p>Innovative solution built with modern technologies.</p>
                </div>
            </div>
            <div class="card">
                <div class="card-img"></div>
                <div class="card-content">
                    <h3>Project Three</h3>
                    <p>Beautiful interface with seamless user experience.</p>
                </div>
            </div>
        </div>
    </div>

    <footer>
        <p>&copy; 2024 Portfolio. All rights reserved.</p>
    </footer>
</body>
</html>`,

  landing: (description: string) => `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Landing Page</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
        .nav { display: flex; justify-content: space-between; align-items: center; padding: 20px 50px; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .logo { font-size: 1.5em; font-weight: bold; background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .hero { text-align: center; padding: 100px 20px; background: linear-gradient(135deg, #f0f9ff 0%, #e0e7ff 100%); }
        .hero h1 { font-size: 3.5em; margin-bottom: 20px; color: #1e293b; }
        .hero p { font-size: 1.3em; color: #64748b; max-width: 700px; margin: 0 auto 40px; }
        .cta-btn { display: inline-block; padding: 15px 40px; background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%); color: white; text-decoration: none; border-radius: 50px; font-weight: 600; font-size: 1.1em; transition: transform 0.3s, box-shadow 0.3s; }
        .cta-btn:hover { transform: translateY(-3px); box-shadow: 0 10px 25px rgba(59, 130, 246, 0.4); }
        .features { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 40px; padding: 80px 50px; max-width: 1200px; margin: 0 auto; }
        .feature { text-align: center; padding: 30px; background: white; border-radius: 15px; box-shadow: 0 5px 20px rgba(0,0,0,0.08); }
        .feature-icon { width: 60px; height: 60px; background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%); border-radius: 15px; margin: 0 auto 20px; display: flex; align-items: center; justify-content: center; font-size: 2em; }
        .feature h3 { margin-bottom: 15px; color: #1e293b; }
        .feature p { color: #64748b; }
        footer { background: #1e293b; color: white; text-align: center; padding: 40px; }
    </style>
</head>
<body>
    <nav class="nav">
        <div class="logo">Brand</div>
        <div>
            <a href="#" class="cta-btn" style="padding: 10px 30px; font-size: 1em;">Get Started</a>
        </div>
    </nav>

    <div class="hero">
        <h1>Transform Your Ideas</h1>
        <p>${description}</p>
        <a href="#features" class="cta-btn">Learn More</a>
    </div>

    <div class="features" id="features">
        <div class="feature">
            <div class="feature-icon">⚡</div>
            <h3>Lightning Fast</h3>
            <p>Optimized performance for the best user experience</p>
        </div>
        <div class="feature">
            <div class="feature-icon">🎨</div>
            <h3>Beautiful Design</h3>
            <p>Stunning visuals that captivate your audience</p>
        </div>
        <div class="feature">
            <div class="feature-icon">🔒</div>
            <h3>Secure & Reliable</h3>
            <p>Built with security and stability in mind</p>
        </div>
    </div>

    <footer>
        <p>&copy; 2024 Your Company. Built with passion.</p>
    </footer>
</body>
</html>`,

  app: (description: string) => `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>App Interface</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #f8fafc; }
        .app-container { display: flex; height: 100vh; }
        .sidebar { width: 250px; background: #1e293b; color: white; padding: 20px; }
        .sidebar h2 { margin-bottom: 30px; font-size: 1.5em; }
        .menu-item { padding: 12px 15px; margin-bottom: 5px; border-radius: 8px; cursor: pointer; transition: background 0.3s; }
        .menu-item:hover { background: #334155; }
        .menu-item.active { background: #3b82f6; }
        .main-content { flex: 1; padding: 40px; overflow-y: auto; }
        .header { background: white; padding: 20px 30px; border-radius: 15px; margin-bottom: 30px; box-shadow: 0 2px 10px rgba(0,0,0,0.05); }
        .header h1 { font-size: 2em; margin-bottom: 10px; }
        .header p { color: #64748b; }
        .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; }
        .card { background: white; padding: 25px; border-radius: 15px; box-shadow: 0 2px 10px rgba(0,0,0,0.05); }
        .card h3 { margin-bottom: 10px; color: #1e293b; }
        .card p { color: #64748b; margin-bottom: 20px; }
        .btn { padding: 10px 20px; background: #3b82f6; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600; }
        .btn:hover { background: #2563eb; }
        .stats { display: flex; gap: 20px; margin-bottom: 30px; }
        .stat { flex: 1; background: white; padding: 20px; border-radius: 15px; box-shadow: 0 2px 10px rgba(0,0,0,0.05); }
        .stat-value { font-size: 2em; font-weight: bold; color: #3b82f6; }
        .stat-label { color: #64748b; margin-top: 5px; }
    </style>
</head>
<body>
    <div class="app-container">
        <div class="sidebar">
            <h2>📱 AppName</h2>
            <div class="menu-item active">Dashboard</div>
            <div class="menu-item">Projects</div>
            <div class="menu-item">Analytics</div>
            <div class="menu-item">Settings</div>
        </div>

        <div class="main-content">
            <div class="header">
                <h1>Dashboard</h1>
                <p>${description}</p>
            </div>

            <div class="stats">
                <div class="stat">
                    <div class="stat-value">2,543</div>
                    <div class="stat-label">Total Users</div>
                </div>
                <div class="stat">
                    <div class="stat-value">842</div>
                    <div class="stat-label">Active Projects</div>
                </div>
                <div class="stat">
                    <div class="stat-value">98%</div>
                    <div class="stat-label">Success Rate</div>
                </div>
            </div>

            <div class="cards">
                <div class="card">
                    <h3>Quick Actions</h3>
                    <p>Get started with common tasks</p>
                    <button class="btn">New Project</button>
                </div>
                <div class="card">
                    <h3>Recent Activity</h3>
                    <p>View your latest updates and changes</p>
                    <button class="btn">View All</button>
                </div>
                <div class="card">
                    <h3>Team Collaboration</h3>
                    <p>Work together with your team members</p>
                    <button class="btn">Invite Team</button>
                </div>
            </div>
        </div>
    </div>
</body>
</html>`,

  ecommerce: (description: string) => `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Shop</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
        .nav { display: flex; justify-content: space-between; align-items: center; padding: 20px 50px; background: white; box-shadow: 0 2px 5px rgba(0,0,0,0.1); }
        .logo { font-size: 1.8em; font-weight: bold; color: #10b981; }
        .nav-links { display: flex; gap: 30px; }
        .nav-links a { text-decoration: none; color: #374151; font-weight: 500; }
        .banner { background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 80px 50px; text-align: center; }
        .banner h1 { font-size: 3em; margin-bottom: 20px; }
        .banner p { font-size: 1.2em; margin-bottom: 30px; }
        .products { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 30px; padding: 60px 50px; max-width: 1400px; margin: 0 auto; }
        .product { background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.1); transition: transform 0.3s; }
        .product:hover { transform: translateY(-5px); }
        .product-img { width: 100%; height: 250px; background: linear-gradient(135deg, #a78bfa 0%, #8b5cf6 100%); }
        .product-info { padding: 20px; }
        .product-title { font-size: 1.2em; margin-bottom: 10px; color: #1f2937; }
        .product-price { font-size: 1.5em; color: #10b981; font-weight: bold; margin-bottom: 15px; }
        .add-btn { width: 100%; padding: 12px; background: #10b981; color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; transition: background 0.3s; }
        .add-btn:hover { background: #059669; }
    </style>
</head>
<body>
    <nav class="nav">
        <div class="logo">🛍️ Shop</div>
        <div class="nav-links">
            <a href="#">Products</a>
            <a href="#">About</a>
            <a href="#">Contact</a>
        </div>
    </nav>

    <div class="banner">
        <h1>Discover Amazing Products</h1>
        <p>${description}</p>
    </div>

    <div class="products">
        <div class="product">
            <div class="product-img"></div>
            <div class="product-info">
                <div class="product-title">Premium Product</div>
                <div class="product-price">$99.99</div>
                <button class="add-btn">Add to Cart</button>
            </div>
        </div>
        <div class="product">
            <div class="product-img"></div>
            <div class="product-info">
                <div class="product-title">Exclusive Item</div>
                <div class="product-price">$149.99</div>
                <button class="add-btn">Add to Cart</button>
            </div>
        </div>
        <div class="product">
            <div class="product-img"></div>
            <div class="product-info">
                <div class="product-title">Limited Edition</div>
                <div class="product-price">$199.99</div>
                <button class="add-btn">Add to Cart</button>
            </div>
        </div>
        <div class="product">
            <div class="product-img"></div>
            <div class="product-info">
                <div class="product-title">Best Seller</div>
                <div class="product-price">$79.99</div>
                <button class="add-btn">Add to Cart</button>
            </div>
        </div>
    </div>
</body>
</html>`,
};

export function generateTemplate(prompt: string, type: 'app' | 'website'): GeneratedTemplate {
  const lowerPrompt = prompt.toLowerCase();

  if (type === 'app') {
    return {
      code: templates.app(prompt),
      template: 'app',
    };
  }

  if (lowerPrompt.includes('portfolio') || lowerPrompt.includes('photographer')) {
    return {
      code: templates.portfolio(prompt),
      template: 'portfolio',
    };
  }

  if (lowerPrompt.includes('shop') || lowerPrompt.includes('ecommerce') || lowerPrompt.includes('e-commerce') || lowerPrompt.includes('store') || lowerPrompt.includes('product')) {
    return {
      code: templates.ecommerce(prompt),
      template: 'ecommerce',
    };
  }

  return {
    code: templates.landing(prompt),
    template: 'landing',
  };
}
