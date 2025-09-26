import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { runPWATests } from '../lib/pwa-testing';
import { 
  Play, 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  Smartphone, 
  Tablet, 
  Monitor,
  Wifi,
  Shield,
  Zap,
  Eye
} from 'lucide-react';

const PWATestPanel = () => {
  const [testResults, setTestResults] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [showPanel, setShowPanel] = useState(false);

  // Only show in development
  useEffect(() => {
    setShowPanel(process.env.NODE_ENV === 'development');
  }, []);

  const runTests = async () => {
    setIsRunning(true);
    try {
      const results = await runPWATests();
      setTestResults(results);
    } catch (error) {
      console.error('Test execution failed:', error);
    } finally {
      setIsRunning(false);
    }
  };

  const getStatusIcon = (passed) => {
    if (passed) {
      return <CheckCircle className="w-4 h-4 text-green-500" />;
    } else {
      return <XCircle className="w-4 h-4 text-red-500" />;
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-orange-600';
    return 'text-red-600';
  };

  const testCategories = [
    { key: 'serviceWorker', label: 'Service Worker', icon: Wifi },
    { key: 'manifest', label: 'Web Manifest', icon: Smartphone },
    { key: 'offline', label: 'Offline Support', icon: Wifi },
    { key: 'installable', label: 'Installable', icon: Monitor },
    { key: 'responsive', label: 'Responsive', icon: Tablet },
    { key: 'performance', label: 'Performance', icon: Zap },
    { key: 'accessibility', label: 'Accessibility', icon: Eye },
    { key: 'security', label: 'Security', icon: Shield }
  ];

  if (!showPanel) {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-4 z-50 max-w-sm">
      <Card className="border-2 border-blue-200 dark:border-blue-800 shadow-lg">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                PWA Test Panel
              </CardTitle>
              <CardDescription className="text-xs">
                Development Testing Tool
              </CardDescription>
            </div>
            <Badge variant="outline" className="text-xs">
              DEV
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Test Runner */}
          <div className="space-y-2">
            <Button 
              onClick={runTests} 
              disabled={isRunning}
              size="sm"
              className="w-full"
            >
              {isRunning ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Running Tests...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Run PWA Tests
                </>
              )}
            </Button>
          </div>

          {/* Test Results */}
          {testResults && (
            <div className="space-y-3">
              {/* Score */}
              <div className="text-center">
                <div className={`text-2xl font-bold ${getScoreColor(testResults.score)}`}>
                  {testResults.score}%
                </div>
                <div className="text-xs text-muted-foreground">
                  {testResults.passedTests}/{testResults.totalTests} tests passed
                </div>
                <Progress 
                  value={testResults.score} 
                  className="mt-2 h-2"
                />
              </div>

              {/* Test Categories */}
              <div className="space-y-1">
                {testCategories.map(category => {
                  const Icon = category.icon;
                  const passed = testResults.results[category.key];
                  
                  return (
                    <div 
                      key={category.key}
                      className="flex items-center justify-between p-2 rounded bg-muted/50"
                    >
                      <div className="flex items-center space-x-2">
                        <Icon className="w-3 h-3 text-muted-foreground" />
                        <span className="text-xs font-medium">
                          {category.label}
                        </span>
                      </div>
                      {getStatusIcon(passed)}
                    </div>
                  );
                })}
              </div>

              {/* Device Tests */}
              {Object.keys(testResults.deviceTests).length > 0 && (
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-muted-foreground">
                    Device Compatibility
                  </div>
                  <div className="flex space-x-1">
                    {Object.entries(testResults.deviceTests).map(([device, passed]) => (
                      <Badge 
                        key={device}
                        variant={passed ? 'default' : 'secondary'}
                        className="text-xs capitalize"
                      >
                        {device}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Recommendations */}
              {testResults.recommendations.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center space-x-1">
                    <AlertCircle className="w-3 h-3 text-orange-500" />
                    <span className="text-xs font-semibold text-orange-600 dark:text-orange-400">
                      Recommendations
                    </span>
                  </div>
                  <div className="space-y-1">
                    {testResults.recommendations.slice(0, 3).map((rec, index) => (
                      <div 
                        key={index}
                        className="text-xs text-muted-foreground p-2 bg-orange-50 dark:bg-orange-950 rounded"
                      >
                        • {rec}
                      </div>
                    ))}
                    {testResults.recommendations.length > 3 && (
                      <div className="text-xs text-muted-foreground text-center">
                        +{testResults.recommendations.length - 3} more
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Quick Actions */}
          <div className="flex space-x-2 text-xs">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => window.location.reload()}
              className="flex-1"
            >
              Reload
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => console.clear()}
              className="flex-1"
            >
              Clear Console
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PWATestPanel;
