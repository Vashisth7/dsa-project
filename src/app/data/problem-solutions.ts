// Dynamic header resolver - avoids bloating compilation with 18 unused headers
export function getRequiredHeaders(code: string): string[] {
  const headers = new Set<string>();
  headers.add('iostream');
  if (/\b(vector)\b/.test(code)) headers.add('vector');
  if (/\b(string|to_string|stoi)\b/.test(code)) headers.add('string');
  if (/\b(unordered_map)\b/.test(code)) headers.add('unordered_map');
  if (/\b(unordered_set)\b/.test(code)) headers.add('unordered_set');
  if (/\bmap\b/.test(code) && !code.includes('unordered_map')) headers.add('map');
  if (/\bset\b/.test(code) && !code.includes('unordered_set')) headers.add('set');
  if (/\bstack\b/.test(code)) headers.add('stack');
  if (/\b(queue|priority_queue)\b/.test(code)) headers.add('queue');
  if (/\bdeque\b/.test(code)) headers.add('deque');
  if (/\barray\b/.test(code)) headers.add('array');
  if (/\b(sort|reverse|max|min|lower_bound|upper_bound|swap|all_of|fill)\b/.test(code)) {
    headers.add('algorithm');
  }
  if (/\b(accumulate|iota)\b/.test(code)) headers.add('numeric');
  if (/\b(INT_MAX|INT_MIN|LLONG_MAX|LLONG_MIN)\b/.test(code)) headers.add('climits');
  if (/\b(abs|sqrt|pow|floor|ceil)\b/.test(code)) headers.add('cmath');
  if (/\b(isalnum|isdigit|isalpha|tolower|toupper)\b/.test(code)) headers.add('cctype');
  if (/\b(stringstream|istringstream|ostringstream)\b/.test(code)) headers.add('sstream');
  return Array.from(headers).sort();
}

// Robust C++ statement and block formatter that does NOT break for-loops
export function formatCppCode(raw: string): string {
  const clean = raw.replace(/\s+/g, ' ').trim();
  let result = '    ';
  let indent = 1;
  const indentStr = () => '    '.repeat(indent);
  let parenDepth = 0;
  let inString = false;

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    const prev = i > 0 ? clean[i - 1] : '';

    if (ch === '"' && prev !== '\\') {
      inString = !inString;
      result += ch;
      continue;
    }

    if (inString) {
      result += ch;
      continue;
    }

    if (ch === '(') {
      parenDepth++;
      result += ch;
    } else if (ch === ')') {
      parenDepth = Math.max(0, parenDepth - 1);
      result += ch;
    } else if (ch === '{') {
      // Check if this is an inline initializer list (e.g. vector<int> a{...})
      let lookaheadDepth = 1;
      let hasSemicolon = false;
      for (let j = i + 1; j < clean.length; j++) {
        if (clean[j] === '{') lookaheadDepth++;
        else if (clean[j] === '}') {
          lookaheadDepth--;
          if (lookaheadDepth === 0) break;
        } else if (clean[j] === ';' && lookaheadDepth === 1) {
          hasSemicolon = true;
          break;
        }
      }

      if (!hasSemicolon) {
        result += '{';
      } else {
        indent++;
        result += ' {\n' + indentStr();
        while (i < clean.length - 1 && clean[i + 1] === ' ') i++;
      }
    } else if (ch === '}') {
      const lastLine = result.split('\n').pop() || '';
      const openCount = (lastLine.match(/\{/g) || []).length;
      const closeCount = (lastLine.match(/\}/g) || []).length;

      if (openCount > closeCount) {
        result += '}';
      } else {
        indent = Math.max(1, indent - 1);
        result = result.replace(/[ ]+$/, '');
        if (!result.endsWith('\n')) result += '\n';
        result += indentStr() + '}';
        while (i < clean.length - 1 && clean[i + 1] === ' ') i++;
        if (i < clean.length - 1 && clean[i + 1] !== ';') {
          result += '\n' + indentStr();
        }
      }
    } else if (ch === ';') {
      if (parenDepth > 0) {
        // Inside for loop header: for (int i = 0; i < n; ++i) -> Keep on one line!
        result += '; ';
        while (i < clean.length - 1 && clean[i + 1] === ' ') i++;
      } else {
        result += ';\n' + indentStr();
        while (i < clean.length - 1 && clean[i + 1] === ' ') i++;
      }
    } else {
      result += ch;
    }
  }

  result = result.replace(/\n\s+$/, '\n');
  return result.trimEnd();
}

function explainCppLine(line: string): string {
  const trimmed = line.trim();
  if (trimmed.startsWith('#include')) return 'Load this library for the algorithm.';
  if (trimmed.startsWith('using namespace')) return 'Use standard library names directly.';
  if (trimmed === 'int main() {' || trimmed === 'int main(){') return 'Start the program.';
  if (trimmed === 'return 0;') return 'Finish the program successfully.';
  if (trimmed === '{') return 'Begin this code block.';
  if (trimmed === '}') return 'End this code block.';
  if (/^for\s*\([^:]+:/.test(trimmed)) return 'Visit each value in the input.';
  if (/^for\s*\(/.test(trimmed)) return 'Visit the next input position.';
  if (/^while\s*\(/.test(trimmed)) return 'Repeat while the condition is true.';
  if (/^if\s*\(/.test(trimmed) && /count\(|find\(|contains\(/.test(trimmed)) {
    return 'Check whether the required value is already stored.';
  }
  if (/^if\s*\(/.test(trimmed)) return 'Check whether this condition is met.';
  if (/^else\b/.test(trimmed)) return 'Handle the other case.';
  if (/\b(cout|printf)\b/.test(trimmed)) return 'Display the current answer or result.';
  if (/^\s*return\b/.test(line)) return 'Return the computed result.';
  if (/\bsort\s*\(/.test(trimmed)) return 'Order values so the next scan can use their positions.';
  if (/\breverse\s*\(/.test(trimmed)) return 'Reverse this range in place.';
  if (
    /^(vector|unordered_map|unordered_set|map|set|stack|queue|priority_queue)\s*</.test(trimmed)
  ) {
    return 'Create the data structure used to track the solution.';
  }
  if (/^(int|long long|bool|string|char|double)\s/.test(trimmed) && /[=({]/.test(trimmed)) {
    return 'Initialize the value used by the algorithm.';
  }
  const assignment = trimmed.match(/^(?:const\s+)?(?:[\w:<>,&*]+\s+)+(\w+)\s*=/);
  if (assignment) return `Initialize or update ${assignment[1]} for the solution.`;
  if (/\+\+|--/.test(trimmed)) return 'Advance to the next position.';
  if (/\.(push_back|insert|emplace)\b/.test(trimmed)) {
    return 'Store this value for a later lookup or step.';
  }
  if (/\.(erase|pop|clear)\b/.test(trimmed)) {
    return 'Remove the value that is no longer needed.';
  }
  return 'Apply this step of the algorithm.';
}

export function addCppLineExplanations(code: string): string {
  return code
    .split('\n')
    .map((line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('//') || trimmed.includes('//')) return line;
      return `${line} // ${explainCppLine(line)}`;
    })
    .join('\n');
}

function explainJavaOrPythonLine(line: string, language: 'java' | 'python'): string {
  const trimmed = line.trim();
  const isPython = language === 'python';

  if (!trimmed) return '';
  if ((isPython && trimmed.startsWith('#')) || (!isPython && trimmed.startsWith('//'))) return '';
  if (/^(from |import )/.test(trimmed)) {
    const imported = trimmed.replace(/^(from |import )/, '').split(/\s+/)[0];
    return `Import ${imported} so the solution can use it.`;
  }
  if (/^package\b/.test(trimmed)) return 'Declare the Java package for this class.';
  if (/^public class\b/.test(trimmed) || /^class\b/.test(trimmed)) {
    return 'Define the class that contains this solution.';
  }
  if (/^public static void main\b/.test(trimmed)) {
    return 'Start the Java program with its example input.';
  }
  if (isPython && /^def\b/.test(trimmed)) {
    return 'Define the function that solves this problem.';
  }
  if (/^(public|private|protected)?\s*(static\s+)?[\w<>[\], ?]+\s+\w+\s*\([^;]*\)\s*\{?$/.test(trimmed)) {
    return 'Define a helper method for the solution.';
  }
  if (/^if\b/.test(trimmed)) {
    if (/\b(in|contains|containsKey|containsValue|\.has)\b/.test(trimmed)) {
      return 'Check whether the needed value has already been stored.';
    }
    if (/==\s*0|isEmpty\(\)|!.*\.length/.test(trimmed)) {
      return 'Handle an empty input or the algorithm’s base case.';
    }
    if (/left|right|low|high|start|end/.test(trimmed)) {
      return 'Check whether the current search or window boundaries meet the condition.';
    }
    return 'Choose the next step based on this condition.';
  }
  if (/^(for|while)\b/.test(trimmed)) {
    if (/enumerate|\.length|range\(|\bin\b/.test(trimmed)) {
      return 'Visit each input value or index once.';
    }
    return 'Repeat this step while the loop condition holds.';
  }
  if (/^else\b/.test(trimmed)) return 'Handle the alternative case.';
  if (trimmed === '{' || trimmed.endsWith('{')) return 'Begin this code block.';
  if (trimmed === '}' || trimmed === '};') return 'End this code block.';
  if (/^return\b/.test(trimmed)) return 'Return the result computed by the algorithm.';
  if (/\b(System\.out\.print|print\s*\()/.test(trimmed)) {
    return 'Display the result for this example input.';
  }
  if (/\b(sort|sorted)\s*\(/.test(trimmed) || /\.sort\s*\(/.test(trimmed)) {
    return 'Sort the values so the next step can use their order.';
  }
  if (/\b(reverse|reversed)\s*\(/.test(trimmed)) {
    return 'Reverse the values or traversal direction.';
  }
  if (/\.(add|append|push|offer)\s*\(/.test(trimmed)) {
    return 'Store this value for a later step or lookup.';
  }
  if (/\.(remove|pop|poll|discard)\s*\(/.test(trimmed)) {
    return 'Remove the value that has been processed or is no longer needed.';
  }
  if (/\.put\s*\(|\[[^\]]+\]\s*=/.test(trimmed)) {
    if (/seen|map|freq|count|memo|cache|dict/i.test(trimmed)) {
      return 'Record the value or frequency so a later lookup is efficient.';
    }
    if (/dp|memo|cache/i.test(trimmed)) {
      return 'Save this subproblem result for reuse.';
    }
    return 'Update the stored value at this index.';
  }
  if (/Math\.(min|max)|\b(min|max)\s*\(/.test(trimmed)) {
    return 'Keep the better candidate while scanning the input.';
  }
  if (/\.get\s*\(|\.containsKey\s*\(|\bin\s+\w+/.test(trimmed)) {
    return 'Look up previously stored information to avoid rescanning.';
  }
  if (/^(int|long|double|boolean|char|String|[\w<>[\], ?]+\s+\w+\s*=)/.test(trimmed)) {
    if (/=\s*(new |new\[|ArrayList|HashMap|HashSet|ArrayDeque|Deque|Map|Set)/.test(trimmed)) {
      return 'Create the data structure used to track the algorithm’s state.';
    }
    if (/=\s*(0|1|false|true|null|Integer\.MAX_VALUE)/.test(trimmed)) {
      return 'Initialize the value that tracks the algorithm’s starting state.';
    }
    return 'Initialize the variable or collection used by the solution.';
  }
  if (/^[A-Za-z_]\w*\s*=/.test(trimmed)) {
    if (/\+=|-=|\+\+|--/.test(trimmed)) return 'Update the running value for the next iteration.';
    if (/max|min\(/.test(trimmed)) return 'Keep the best candidate found so far.';
    return 'Update the algorithm’s state using the current input.';
  }
  if (/^(break|continue)\b/.test(trimmed)) {
    return trimmed.startsWith('break')
      ? 'Stop scanning because the required condition has been met.'
      : 'Skip this value and continue with the next iteration.';
  }
  if (/^#|^\/\//.test(trimmed)) return '';
  return 'Use the current values to advance the algorithm.';
}

export function addCodeLineExplanations(
  code: string,
  language: 'cpp' | 'java' | 'python' | 'ts',
): string {
  if (language === 'cpp') return addCppLineExplanations(code);
  if (language === 'java' || language === 'python') {
    const prefix = language === 'python' ? '#' : '//';
    return code
      .split('\n')
      .map((line) => {
        const trimmed = line.trim();
        if (
          !trimmed ||
          (language === 'python' && trimmed.startsWith('#')) ||
          (language === 'java' && (trimmed.startsWith('//') || trimmed.includes('//')))
        ) {
          return line;
        }
        return `${line} ${prefix} ${explainJavaOrPythonLine(line, language)}`;
      })
      .join('\n');
  }
  const prefix = '//';
  return code
    .split('\n')
    .map((line) => {
      const trimmed = line.trim();
      if (
        !trimmed ||
        trimmed.startsWith('//') ||
        trimmed.includes('//')
      ) {
        return line;
      }
      const note = /^(from |import |package )/.test(trimmed)
        ? 'Import a library needed by this solution.'
        : /^\s*(public |private |static |class |def |function |export |int main|void |int |long |String |boolean )/.test(
              line,
            )
          ? 'Define a function, class, or value used by the solution.'
          : /^(if|else if|else|for|while)\b/.test(trimmed)
            ? 'Apply the next decision or iteration.'
            : /^\s*return\b/.test(line)
              ? 'Return the computed result.'
              : /\b(print|println|console\.log|cout)\b/.test(trimmed)
                ? 'Display the result.'
                : 'Complete this step of the algorithm.';
      return `${line} ${prefix} ${note}`;
    })
    .join('\n');
}

const bodies: Record<string, string[]> = {
  arrays: [
    `vector<int> a{2, 7, 11, 15}; int target = 9; unordered_map<int,int> seen; for (int i=0;i<(int)a.size();++i) { if (seen.count(target-a[i])) { cout << seen[target-a[i]] << " " << i; return 0; } seen[a[i]]=i; } cout << "No pair";`,
    `vector<int> prices{7,1,5,3,6,4}; int low=INT_MAX, best=0; for (int p:prices) { low=min(low,p); best=max(best,p-low); } cout << best;`,
    `vector<int> a{-2,1,-3,4,-1,2,1,-5,4}; int run=a[0], best=a[0]; for (int i=1;i<(int)a.size();++i) { run=max(a[i],run+a[i]); best=max(best,run); } cout << best;`,
    `vector<int> a{1,2,3,4}; int n=a.size(); vector<int> out(n,1); for(int i=1;i<n;++i) out[i]=out[i-1]*a[i-1]; int suffix=1; for(int i=n-1;i>=0;--i){out[i]*=suffix;suffix*=a[i];} for(int x:out) cout<<x<<" ";`,
    `vector<int> a{0,1,0,3,12}; int write=0; for(int x:a) if(x!=0) a[write++]=x; while(write<(int)a.size()) a[write++]=0; for(int x:a) cout<<x<<" ";`,
    `vector<int> a{1,2,3,1}; unordered_set<int> seen; bool duplicate=false; for(int x:a) if(!seen.insert(x).second) duplicate=true; cout<<(duplicate?"true":"false");`,
    `vector<int> a{2,2,1,1,1,2,2}; int candidate=0,count=0; for(int x:a){if(count==0) candidate=x; count+=(x==candidate)?1:-1;} cout<<candidate;`,
    `vector<int> a{3,0,1}; int n=a.size(); int missing=n*(n+1)/2-accumulate(a.begin(),a.end(),0); cout<<missing;`,
    `vector<int> a{1,2,3,4,5,6,7}; int k=3,n=a.size(); k%=n; reverse(a.begin(),a.end()); reverse(a.begin(),a.begin()+k); reverse(a.begin()+k,a.end()); for(int x:a) cout<<x<<" ";`,
    `vector<vector<int>> a{{1,3},{2,6},{8,10},{15,18}}; sort(a.begin(),a.end()); vector<vector<int>> out; for(auto v:a){if(out.empty()||out.back()[1]<v[0]) out.push_back(v); else out.back()[1]=max(out.back()[1],v[1]);} for(auto v:out) cout<<"["<<v[0]<<","<<v[1]<<"] ";`,
    `vector<int> a{-1,0,1,2,-1,-4}; sort(a.begin(),a.end()); for(int i=0;i<(int)a.size()-2;++i){if(i&&a[i]==a[i-1])continue; int l=i+1,r=a.size()-1; while(l<r){int s=a[i]+a[l]+a[r]; if(s==0){cout<<a[i]<<","<<a[l]<<","<<a[r]<<" "; ++l;--r;while(l<r&&a[l]==a[l-1])++l;}else if(s<0)++l;else --r;}}`,
    `vector<int> h{1,8,6,2,5,4,8,3,7}; int l=0,r=h.size()-1,best=0; while(l<r){best=max(best,(r-l)*min(h[l],h[r])); if(h[l]<h[r])++l;else --r;} cout<<best;`,
    `vector<int> a{1,1,1}; int k=2,sum=0; long long answer=0; unordered_map<int,int> freq{{0,1}}; for(int x:a){sum+=x; answer+=freq[sum-k]; ++freq[sum];} cout<<answer;`,
    `vector<int> a{100,4,200,1,3,2}; unordered_set<int>s(a.begin(),a.end()); int best=0; for(int x:s) if(!s.count(x-1)){int y=x;while(s.count(y))++y;best=max(best,y-x);} cout<<best;`,
    `vector<int> a{1,3,4,2,2}; int slow=a[0],fast=a[0]; do{slow=a[slow];fast=a[a[fast]];}while(slow!=fast); slow=a[0];while(slow!=fast){slow=a[slow];fast=a[fast];} cout<<slow;`,
  ],
  strings: [
    `string s="A man, a plan, a canal: Panama"; int l=0,r=s.size()-1; bool ok=true; while(l<r){while(l<r&&!isalnum((unsigned char)s[l]))++l;while(l<r&&!isalnum((unsigned char)s[r]))--r;if(tolower((unsigned char)s[l++])!=tolower((unsigned char)s[r--]))ok=false;} cout<<(ok?"true":"false");`,
    `string a="anagram",b="nagaram"; array<int,256> f{}; for(unsigned char c:a)++f[c];for(unsigned char c:b)--f[c];cout<<(all_of(f.begin(),f.end(),[](int x){return x==0;})?"true":"false");`,
    `string s="leetcode"; array<int,256> f{};for(unsigned char c:s)++f[c];int i=0;while(i<(int)s.size()&&f[(unsigned char)s[i]]!=1)++i;cout<<(i==(int)s.size()?-1:i);`,
    `vector<string> a{"flower","flow","flight"};string p=a[0];for(auto&s:a)while(s.compare(0,p.size(),p)!=0)p.pop_back();cout<<p;`,
    `string s="  the sky   is blue  ";stringstream in(s);vector<string>w;string x;while(in>>x)w.push_back(x);reverse(w.begin(),w.end());for(int i=0;i<(int)w.size();++i)cout<<(i?" ":"")<<w[i];`,
    `string s="aaabbc";string out;for(int i=0;i<(int)s.size();){int j=i;while(j<(int)s.size()&&s[j]==s[i])++j;out+=s[i];if(j-i>1)out+=to_string(j-i);i=j;}cout<<out;`,
    `string s="babad",best;for(int c=0;c<(int)s.size();++c)for(int d=0;d<2;++d){int l=c,r=c+d;while(l>=0&&r<(int)s.size()&&s[l]==s[r]){if(r-l+1>(int)best.size())best=s.substr(l,r-l+1);--l;++r;}}cout<<best;`,
    `vector<string>w{"eat","tea","tan","ate","nat","bat"};map<string,vector<string>> g;for(auto s:w){string k=s;sort(k.begin(),k.end());g[k].push_back(s);}for(auto&[k,v]:g){for(auto&s:v)cout<<s<<" ";cout<<"| ";}`,
    `string a="egg",b="add";unordered_map<char,char> f,r;bool ok=true;for(int i=0;i<(int)a.size();++i){if((f.count(a[i])&&f[a[i]]!=b[i])||(r.count(b[i])&&r[b[i]]!=a[i]))ok=false;f[a[i]]=b[i];r[b[i]]=a[i];}cout<<(ok?"true":"false");`,
    `string s="MCMXCIV";unordered_map<char,int>v{{'I',1},{'V',5},{'X',10},{'L',50},{'C',100},{'D',500},{'M',1000}};int n=0;for(int i=0;i<(int)s.size();++i)n+=(i+1<(int)s.size()&&v[s[i]]<v[s[i+1]])?-v[s[i]]:v[s[i]];cout<<n;`,
    `string text="mississippi",pat="issip";vector<int> pi(pat.size());for(int i=1,j=0;i<(int)pat.size();++i){while(j&&pat[i]!=pat[j])j=pi[j-1];if(pat[i]==pat[j])pi[i]=++j;}int ans=-1;for(int i=0,j=0;i<(int)text.size();++i){while(j&&text[i]!=pat[j])j=pi[j-1];if(text[i]==pat[j])++j;if(j==(int)pat.size()){ans=i-j+1;break;}}cout<<ans;`,
    `string s="AABABBA";int k=1;array<int,26> f{};int l=0,best=0,mx=0;for(int r=0;r<(int)s.size();++r){mx=max(mx,++f[s[r]-'A']);while(r-l+1-mx>k)--f[s[l++]-'A'];best=max(best,r-l+1);}cout<<best;`,
    `string s="ADOBECODEBANC",t="ABC";array<int,128> need{};for(char c:t)++need[c];int missing=t.size(),l=0,start=0,best=INT_MAX;for(int r=0;r<(int)s.size();++r){if(need[s[r]]-->0)--missing;while(!missing){if(r-l+1<best)best=r-l+1,start=l;if(++need[s[l++]]>0)++missing;}}cout<<(best==INT_MAX?"":s.substr(start,best));`,
    `string s="3[a2[c]]";stack<int> counts;stack<string> prev;string cur;int num=0;for(char c:s){if(isdigit(c))num=num*10+c-'0';else if(c=='['){counts.push(num);prev.push(cur);num=0;cur="";}else if(c==']'){string t=cur;cur=prev.top();prev.pop();cur+=string(counts.top(),0).replace(0,counts.top(),t);counts.pop();}else cur+=c;}cout<<cur;`,
    `string a="456",b="77",out;int i=a.size()-1,j=b.size()-1,carry=0;while(i>=0||j>=0||carry){int n=carry+(i>=0?a[i--]-'0':0)+(j>=0?b[j--]-'0':0);out+=char('0'+n%10);carry=n/10;}reverse(out.begin(),out.end());cout<<out;`,
  ],
  hashing: [
    `vector<int>a{2,7,11,15};int target=9;unordered_map<int,int>m;for(int i=0;i<(int)a.size();++i){if(m.count(target-a[i])){cout<<m[target-a[i]]<<" "<<i;return 0;}m[a[i]]=i;}cout<<"none";`,
    `vector<int>a{1,2,3,1};unordered_set<int>s;bool dup=false;for(int x:a)if(!s.insert(x).second)dup=true;cout<<dup;`,
    `string a="listen",b="silent";array<int,26>f{};for(char c:a)++f[c-'a'];for(char c:b)--f[c-'a'];cout<<(all_of(f.begin(),f.end(),[](int n){return n==0;}));`,
    `vector<string>w{"eat","tea","tan","ate","nat","bat"};map<string,vector<string>>g;for(auto s:w){string k=s;sort(k.begin(),k.end());g[k].push_back(s);}for(auto&[k,v]:g){for(auto&s:v)cout<<s<<" ";cout<<"| ";}`,
    `vector<int>a{1,1,1,2,2,3};unordered_map<int,int>f;for(int x:a)++f[x];priority_queue<pair<int,int>>q;for(auto entry:f)q.push({entry.second,-entry.first});for(int i=0;i<2;++i){cout<<-q.top().second<<" ";q.pop();}`,
    `vector<int>a{100,4,200,1,3,2};unordered_set<int>s(a.begin(),a.end());int best=0;for(int x:s)if(!s.count(x-1)){int y=x;while(s.count(y))++y;best=max(best,y-x);}cout<<best;`,
    `vector<int>a{1,1,1};int k=2,sum=0;long long ans=0;unordered_map<int,int>f{{0,1}};for(int x:a){sum+=x;ans+=f[sum-k];++f[sum];}cout<<ans;`,
    `vector<int>a{1,2,2,1},b{2,2};unordered_set<int>s(a.begin(),a.end()),out;for(int x:b)if(s.count(x))out.insert(x);for(int x:out)cout<<x<<" ";`,
    `string a="paper",b="title";unordered_map<char,char>f,r;bool ok=true;for(int i=0;i<(int)a.size();++i){if((f.count(a[i])&&f[a[i]]!=b[i])||(r.count(b[i])&&r[b[i]]!=a[i]))ok=false;f[a[i]]=b[i];r[b[i]]=a[i];}cout<<ok;`,
    `string p="abba",s="dog cat cat dog";stringstream in(s);vector<string>w;string x;while(in>>x)w.push_back(x);map<char,string>f;map<string,char>r;bool ok=p.size()==w.size();for(int i=0;ok&&i<(int)p.size();++i){if((f.count(p[i])&&f[p[i]]!=w[i])||(r.count(w[i])&&r[w[i]]!=p[i]))ok=false;f[p[i]]=w[i];r[w[i]]=p[i];}cout<<ok;`,
    `int n=19;unordered_set<int>s;while(n!=1&&!s.count(n)){s.insert(n);int t=0;while(n){int d=n%10;t+=d*d;n/=10;}n=t;}cout<<(n==1);`,
    `string s="cbaebabacd",p="abc";array<int,26>a{},b{};for(char c:p)++a[c-'a'];for(int i=0;i<(int)s.size();++i){++b[s[i]-'a'];if(i>=(int)p.size())--b[s[i-p.size()]-'a'];if(b==a)cout<<i-(int)p.size()+1<<" ";}`,
    `string s="loveleetcode";array<int,26>f{};for(char c:s)++f[c-'a'];int i=0;while(i<(int)s.size()&&f[s[i]-'a']!=1)++i;cout<<(i==(int)s.size()?-1:i);`,
    `vector<int>a{1,2,3,1};int k=3;unordered_set<int>s;for(int i=0;i<(int)a.size();++i){if(s.count(a[i])){cout<<"true";return 0;}s.insert(a[i]);if(i>=k)s.erase(a[i-k]);}cout<<"false";`,
    `string note="aa",mag="aab";array<int,26>f{};for(char c:mag)++f[c-'a'];bool ok=true;for(char c:note)if(--f[c-'a']<0)ok=false;cout<<ok;`,
  ],
  'two-pointers': [
    `string s="race a car";int l=0,r=s.size()-1;bool ok=true;while(l<r){while(l<r&&!isalnum((unsigned char)s[l]))++l;while(l<r&&!isalnum((unsigned char)s[r]))--r;if(tolower((unsigned char)s[l++])!=tolower((unsigned char)s[r--]))ok=false;}cout<<ok;`,
    `vector<int>a{2,7,11,15};int target=9,l=0,r=a.size()-1;while(l<r){int s=a[l]+a[r];if(s==target){cout<<l+1<<" "<<r+1;break;}if(s<target)++l;else --r;}`,
    `vector<int>a{-1,0,1,2,-1,-4};sort(a.begin(),a.end());for(int i=0;i<(int)a.size()-2;++i){if(i&&a[i]==a[i-1])continue;int l=i+1,r=a.size()-1;while(l<r){int s=a[i]+a[l]+a[r];if(s==0){cout<<a[i]<<","<<a[l]<<","<<a[r]<<" ";++l;--r;while(l<r&&a[l]==a[l-1])++l;}else if(s<0)++l;else --r;}}`,
    `vector<int>h{1,8,6,2,5,4,8,3,7};int l=0,r=h.size()-1,b=0;while(l<r){b=max(b,(r-l)*min(h[l],h[r]));if(h[l]<h[r])++l;else --r;}cout<<b;`,
    `vector<int>a{1,1,2};int w=0;for(int x:a)if(w==0||x!=a[w-1])a[w++]=x;cout<<w;`,
    `vector<int>a{0,1,0,3,12};int w=0;for(int x:a)if(x)a[w++]=x;while(w<(int)a.size())a[w++]=0;for(int x:a)cout<<x<<" ";`,
    `vector<int>a{2,0,2,1,1,0};int low=0,mid=0,high=a.size()-1;while(mid<=high){if(a[mid]==0)swap(a[low++],a[mid++]);else if(a[mid]==1)++mid;else swap(a[mid],a[high--]);}for(int x:a)cout<<x<<" ";`,
    `vector<int>a{-4,-1,0,3,10},out(a.size());int l=0,r=a.size()-1;for(int w=r;w>=0;--w){if(abs(a[l])>abs(a[r]))out[w]=a[l]*a[l++];else out[w]=a[r]*a[r--];}for(int x:out)cout<<x<<" ";`,
    `vector<int>a{3,2,2,3};int val=3,w=0;for(int x:a)if(x!=val)a[w++]=x;cout<<w;`,
    `string a="ab#c",b="ad#c";auto clean=[](string s){string r;for(char c:s)if(c=='#'){if(!r.empty())r.pop_back();}else r+=c;return r;};cout<<(clean(a)==clean(b));`,
    `vector<int>h{0,1,0,2,1,0,1,3,2,1,2,1};int l=0,r=h.size()-1,lm=0,rm=0,water=0;while(l<r)if(h[l]<h[r]){lm=max(lm,h[l]);water+=lm-h[l++];}else{rm=max(rm,h[r]);water+=rm-h[r--];}cout<<water;`,
    `vector<int>a{2,3,1,2,4,3};int target=7,l=0,sum=0,best=INT_MAX;for(int r=0;r<(int)a.size();++r){sum+=a[r];while(sum>=target){best=min(best,r-l+1);sum-=a[l++];}}cout<<(best==INT_MAX?0:best);`,
    `string s="ababcbacadefegdehijhklij";array<int,256>last{};for(int i=0;i<(int)s.size();++i)last[(unsigned char)s[i]]=i;int start=0,end=0;for(int i=0;i<(int)s.size();++i){end=max(end,last[(unsigned char)s[i]]);if(i==end){cout<<end-start+1<<" ";start=i+1;}}`,
    `string s="abc",t="ahbgdc";int j=0;for(char c:s)if(j<(int)t.size()&&c==t[j])++j;cout<<(j==(int)s.size());`,
    `vector<int>a{1,2,3,0,0,0},b{2,5,6};int m=3,n=3,i=m-1,j=n-1,w=m+n-1;while(j>=0)a[w--]=(i>=0&&a[i]>b[j])?a[i--]:b[j--];for(int x:a)cout<<x<<" ";`,
  ],
  'sliding-window': [
    `string s="abcabcbb";array<int,256>last;last.fill(-1);int l=0,b=0;for(int r=0;r<(int)s.size();++r){l=max(l,last[(unsigned char)s[r]]+1);last[(unsigned char)s[r]]=r;b=max(b,r-l+1);}cout<<b;`,
    `string s="ADOBECODEBANC",t="ABC";array<int,128>need{};for(char c:t)++need[c];int miss=t.size(),l=0,b=INT_MAX,st=0;for(int r=0;r<(int)s.size();++r){if(need[s[r]]-->0)--miss;while(!miss){if(r-l+1<b)b=r-l+1,st=l;if(++need[s[l++]]>0)++miss;}}cout<<(b==INT_MAX?"":s.substr(st,b));`,
    `string s="AABABBA";int k=1,l=0,mx=0,b=0;array<int,26>f{};for(int r=0;r<(int)s.size();++r){mx=max(mx,++f[s[r]-'A']);while(r-l+1-mx>k)--f[s[l++]-'A'];b=max(b,r-l+1);}cout<<b;`,
    `string s="oidbcaf",p="abc";array<int,128>a{},w{};for(char c:p)++a[c];for(int i=0;i<(int)s.size();++i){++w[s[i]];if(i>=(int)p.size())--w[s[i-p.size()]];if(w==a){cout<<"true";return 0;}}cout<<"false";`,
    `string s="cbaebabacd",p="abc";array<int,26>a{},w{};for(char c:p)++a[c-'a'];for(int i=0;i<(int)s.size();++i){++w[s[i]-'a'];if(i>=(int)p.size())--w[s[i-p.size()]-'a'];if(w==a)cout<<i-(int)p.size()+1<<" ";}`,
    `vector<int>a{1,12,-5,-6,50,3};int k=4,sum=accumulate(a.begin(),a.begin()+k,0),best=sum;for(int i=k;i<(int)a.size();++i){sum+=a[i]-a[i-k];best=max(best,sum);}cout<<(double)best/k;`,
    `vector<int>a{1,1,1,0,0,0,1,1,1,1,0};int k=2,l=0,z=0,b=0;for(int r=0;r<(int)a.size();++r){z+=a[r]==0;while(z>k)z-=a[l++]==0;b=max(b,r-l+1);}cout<<b;`,
    `vector<int>a{2,3,1,2,4,3};int target=7,l=0,sum=0,b=INT_MAX;for(int r=0;r<(int)a.size();++r){sum+=a[r];while(sum>=target){b=min(b,r-l+1);sum-=a[l++];}}cout<<(b==INT_MAX?0:b);`,
    `vector<int>a{1,2,1,2,3};unordered_map<int,int>f;int l=0,b=0;for(int r=0;r<(int)a.size();++r){++f[a[r]];while(f.size()>2){if(--f[a[l]]==0)f.erase(a[l]);++l;}b=max(b,r-l+1);}cout<<b;`,
    `vector<int>a{1,3,-1,-3,5,3,6,7};int k=3;deque<int>q;for(int i=0;i<(int)a.size();++i){while(!q.empty()&&q.front()<=i-k)q.pop_front();while(!q.empty()&&a[q.back()]<=a[i])q.pop_back();q.push_back(i);if(i>=k-1)cout<<a[q.front()]<<" ";}`,
    `vector<int>a{1,2,1,2,3};auto atMost=[&](int k){unordered_map<int,int>f;int l=0;long long n=0;for(int r=0;r<(int)a.size();++r){++f[a[r]];while((int)f.size()>k){if(--f[a[l]]==0)f.erase(a[l]);++l;}n+=r-l+1;}return n;};cout<<atMost(2)-atMost(1);`,
    `vector<int>a{0,0,1,1,1,0,0};int k=2,l=0,z=0,b=0;for(int r=0;r<(int)a.size();++r){z+=a[r]==0;while(z>k)z-=a[l++]==0;b=max(b,r-l+1);}cout<<b;`,
    `vector<int>a{1,5,4,2,9,9,9};int k=3,l=0,sum=0,b=0;unordered_map<int,int>f;for(int r=0;r<(int)a.size();++r){sum+=a[r];++f[a[r]];if(r-l+1>k){sum-=a[l];if(--f[a[l]]==0)f.erase(a[l]);++l;}if(r-l+1==k&&f.size()==k)b=max(b,sum);}cout<<b;`,
    `string s="AAAAACCCCCAAAAACCCCCCAAAAAGGGTTT";unordered_set<string>seen,out;for(int i=0;i+10<=(int)s.size();++i){string x=s.substr(i,10);if(!seen.insert(x).second)out.insert(x);}for(auto&x:out)cout<<x<<" ";`,
    `vector<int>a{1,1,4,2,3};int x=5,total=accumulate(a.begin(),a.end(),0),target=total-x,l=0,sum=0,b=-1;for(int r=0;r<(int)a.size();++r){sum+=a[r];while(l<=r&&sum>target)sum-=a[l++];if(sum==target)b=max(b,r-l+1);}cout<<(b<0?-1:(int)a.size()-b);`,
  ],
  'linked-lists': [
    `struct N{int v;N*n;N(int x):v(x),n(nullptr){}};N*a=new N(1);a->n=new N(2);a->n->n=new N(3);N*p=nullptr,*c=a;while(c){N*n=c->n;c->n=p;p=c;c=n;}for(c=p;c;c=c->n)cout<<c->v<<" ";while(p){N*n=p->n;delete p;p=n;}`,
    `vector<int>a{1,2,4},b{1,3,4},v;v.insert(v.end(),a.begin(),a.end());v.insert(v.end(),b.begin(),b.end());sort(v.begin(),v.end());for(int x:v)cout<<x<<" ";`,
    `vector<int>next{1,2,3,1};int slow=0,fast=0;do{slow=next[slow];fast=next[next[fast]];}while(slow!=fast);cout<<"cycle";`,
    `vector<int>a{3,2,0,-4};int entry=1,slow=0,fast=0;do{slow=a[slow];fast=a[a[fast]];}while(slow!=fast);slow=0;while(slow!=fast)slow=a[slow],fast=a[fast];cout<<"cycle entry index "<<slow;`,
    `vector<int>a{1,2,3,4,5};int n=2,fast=0,slow=0;for(int i=0;i<n;++i)++fast;while(fast+1<(int)a.size())++fast,++slow;a.erase(a.begin()+slow);for(int x:a)cout<<x<<" ";`,
    `vector<int>a{1,2,3,4,5};cout<<a[a.size()/2];`,
    `vector<int>a{1,2,2,1};bool ok=true;for(int i=0,j=a.size()-1;i<j;++i,--j)if(a[i]!=a[j])ok=false;cout<<ok;`,
    `vector<int>a{4,1,8,4,5},b{5,6,1,8,4};int i=0,j=0;while(i<(int)a.size()||j<(int)b.size()){if(i==(int)a.size())i=0;if(j==(int)b.size())j=0;if(a[i]==b[j]){cout<<a[i];break;}++i;++j;}`,
    `vector<int>a{2,4,3},b{5,6,4};vector<int>out;int carry=0;for(int i=0;i<(int)a.size()||i<(int)b.size()||carry;++i){int s=carry+(i<(int)a.size()?a[i]:0)+(i<(int)b.size()?b[i]:0);out.push_back(s%10);carry=s/10;}for(int x:out)cout<<x<<" ";`,
    `vector<int>a{1,2,3,4};vector<int>b(a.begin(),a.begin()+2);vector<int>c(a.begin()+2,a.end());reverse(c.begin(),c.end());vector<int>o;for(int i=0;i<(int)b.size();++i){o.push_back(b[i]);if(i<(int)c.size())o.push_back(c[i]);}for(int x:o)cout<<x<<" ";`,
    `vector<int>a{1,2,3,4};for(int i=0;i+1<(int)a.size();i+=2)swap(a[i],a[i+1]);for(int x:a)cout<<x<<" ";`,
    `vector<int>a{1,2,3,4,5};int k=2;k%=a.size();rotate(a.begin(),a.end()-k,a.end());for(int x:a)cout<<x<<" ";`,
    `vector<int>a{1,1,2,3,3};vector<int>o;for(int x:a)if(o.empty()||o.back()!=x)o.push_back(x);for(int x:o)cout<<x<<" ";`,
    `vector<int>a{4,2,1,3};stable_sort(a.begin(),a.end());for(int x:a)cout<<x<<" ";`,
    `vector<int>a{1,2,3,4,5,6};int k=2;for(int start=0;start+k<=(int)a.size();start+=k)reverse(a.begin()+start,a.begin()+start+k);for(int x:a)cout<<x<<" ";`,
  ],
  'stacks-queues': [
    `string s="({[]})";stack<char>st;bool ok=true;for(char c:s){if(c=='('||c=='['||c=='{')st.push(c);else if(st.empty()||(c==')'&&st.top()!='(')||(c==']'&&st.top()!='[')||(c=='}'&&st.top()!='{')){ok=false;break;}else st.pop();}cout<<(ok&&st.empty());`,
    `stack<pair<int,int>>s;s.push({3,3});s.push({5,3});s.push({2,2});cout<<s.top().second;`,
    `stack<int>in,out;for(int x:{1,2,3})in.push(x);while(!in.empty())out.push(in.top()),in.pop();cout<<out.top();`,
    `vector<int>a{73,74,75,71,69,72,76,73},o(a.size());stack<int>s;for(int i=0;i<(int)a.size();++i){while(!s.empty()&&a[i]>a[s.top()])o[s.top()]=i-s.top(),s.pop();s.push(i);}for(int x:o)cout<<x<<" ";`,
    `vector<int>a{4,1,2};stack<int>s;unordered_map<int,int>next;for(int x:{1,3,4,2}){while(!s.empty()&&s.top()<x)next[s.top()]=x,s.pop();s.push(x);}for(int x:a)cout<<(next.count(x)?next[x]:-1)<<" ";`,
    `vector<string>t{"2","1","+","3","*"};stack<int>s;for(auto x:t){if(x=="+"||x=="-"||x=="*"||x=="/"){int b=s.top();s.pop();int a=s.top();s.pop();s.push(x=="+"?a+b:x=="-"?a-b:x=="*"?a*b:a/b);}else s.push(stoi(x));}cout<<s.top();`,
    `int n=3;function<void(string,int,int)>go=[&](string s,int o,int c){if(s.size()==2*n){cout<<s<<" ";return;}if(o<n)go(s+"(",o+1,c);if(c<o)go(s+")",o,c+1);};go("",0,0);`,
    `vector<int>a{5,10,-5};vector<int>s;for(int x:a){bool alive=true;while(alive&&x<0&&!s.empty()&&s.back()>0){if(s.back()<-x)s.pop_back();else if(s.back()==-x)s.pop_back(),alive=false;else alive=false;}if(alive)s.push_back(x);}for(int x:s)cout<<x<<" ";`,
    `string s="3[a2[c]]";stack<int>n;stack<string>p;string cur;int k=0;for(char c:s){if(isdigit(c))k=k*10+c-'0';else if(c=='[')n.push(k),p.push(cur),cur="",k=0;else if(c==']'){string x=cur;cur=p.top();p.pop();for(int i=0;i<n.top();++i)cur+=x;n.pop();}else cur+=c;}cout<<cur;`,
    `vector<int>h{2,1,5,6,2,3};stack<int>s;int best=0;for(int i=0;i<=(int)h.size();++i){int x=i==(int)h.size()?0:h[i];while(!s.empty()&&h[s.top()]>x){int height=h[s.top()];s.pop();best=max(best,height*(s.empty()?i:i-s.top()-1));}s.push(i);}cout<<best;`,
    `vector<int>a{1,3,-1,-3,5,3,6,7};int k=3;deque<int>q;for(int i=0;i<(int)a.size();++i){while(!q.empty()&&q.front()<=i-k)q.pop_front();while(!q.empty()&&a[q.back()]<=a[i])q.pop_back();q.push_back(i);if(i>=k-1)cout<<a[q.front()]<<" ";}`,
    `queue<int>q;for(int x:{1,2,3})q.push(x);stack<int>s;while(!q.empty())s.push(q.front()),q.pop();while(!s.empty())q.push(s.top()),s.pop();cout<<q.front();`,
    `string p="/home//foo/";stringstream ss(p);string x;vector<string>s;while(getline(ss,x,'/'))if(x!=""&&x!="."){if(x==".."){if(!s.empty())s.pop_back();}else s.push_back(x);}cout<<"/";for(int i=0;i<(int)s.size();++i)cout<<(i?"/":"")<<s[i];`,
    `string s="1432219";int k=3;string out;for(char c:s){while(k&&!out.empty()&&out.back()>c)out.pop_back(),--k;out+=c;}while(k--)out.pop_back();int i=0;while(i+1<(int)out.size()&&out[i]=='0')++i;cout<<out.substr(i);`,
    `vector<int>p{100,80,60,70,60,75,85},span;stack<pair<int,int>>s;for(int x:p){int n=1;while(!s.empty()&&s.top().first<=x)n+=s.top().second,s.pop();s.push({x,n});span.push_back(n);}for(int x:span)cout<<x<<" ";`,
  ],
  'binary-search': [
    `vector<int>a{-1,0,3,5,9,12};int target=9,l=0,r=a.size()-1,ans=-1;while(l<=r){int m=l+(r-l)/2;if(a[m]==target){ans=m;break;}if(a[m]<target)l=m+1;else r=m-1;}cout<<ans;`,
    `vector<int>a{1,3,5,6};cout<<lower_bound(a.begin(),a.end(),2)-a.begin();`,
    `vector<int>a{5,7,7,8,8,10};auto l=lower_bound(a.begin(),a.end(),8),r=upper_bound(a.begin(),a.end(),8);cout<<(l==r?-1:(int)(l-a.begin()))<<" "<<(l==r?-1:(int)(r-a.begin()-1));`,
    `vector<int>a{4,5,6,7,0,1,2};int t=0,l=0,r=a.size()-1,ans=-1;while(l<=r){int m=(l+r)/2;if(a[m]==t){ans=m;break;}if(a[l]<=a[m]){if(a[l]<=t&&t<a[m])r=m-1;else l=m+1;}else if(a[m]<t&&t<=a[r])l=m+1;else r=m-1;}cout<<ans;`,
    `vector<int>a{3,4,5,1,2};int l=0,r=a.size()-1;while(l<r){int m=(l+r)/2;if(a[m]>a[r])l=m+1;else r=m;}cout<<a[l];`,
    `vector<vector<int>>a{{1,3,5},{7,9,11}};int t=9,m=a.size(),n=a[0].size(),l=0,r=m*n-1,ans=0;while(l<=r){int x=(l+r)/2,v=a[x/n][x%n];if(v==t){ans=1;break;}if(v<t)l=x+1;else r=x-1;}cout<<ans;`,
    `vector<int>a{1,2,3,1};int l=0,r=a.size()-1;while(l<r){int m=(l+r)/2;if(a[m]>a[m+1])r=m;else l=m+1;}cout<<l;`,
    `int x=27,l=0,r=x;while(l<=r){long long m=l+(r-l)/2;if(m*m<=x)l=m+1;else r=m-1;}cout<<r;`,
    `vector<int>p{3,6,7,11};int h=8,l=1,r=*max_element(p.begin(),p.end());while(l<r){int m=(l+r)/2;long long hours=0;for(int x:p)hours+=(x+m-1)/m;if(hours<=h)r=m;else l=m+1;}cout<<l;`,
    `vector<int>w{1,2,3,4,5,6,7,8,9,10};int days=5,l=*max_element(w.begin(),w.end()),r=accumulate(w.begin(),w.end(),0);while(l<r){int m=(l+r)/2,d=1,s=0;for(int x:w)if(s+x>m)++d,s=x;else s+=x;if(d<=days)r=m;else l=m+1;}cout<<l;`,
    `vector<int>a{1,3},b{2};if(a.size()>b.size())swap(a,b);int m=a.size(),n=b.size(),l=0,r=m;while(l<=r){int i=(l+r)/2,j=(m+n+1)/2-i;int al=i? a[i-1]:INT_MIN,ar=i<m?a[i]:INT_MAX,bl=j?b[j-1]:INT_MIN,br=j<n?b[j]:INT_MAX;if(al<=br&&bl<=ar){if((m+n)%2)cout<<max(al,bl);else cout<<(max(al,bl)+min(ar,br))/2.0;break;}if(al>br)r=i-1;else l=i+1;}`,
    `map<string,vector<pair<int,string>>>m;m["foo"]={{1,"bar"},{4,"baz"}};int t=3;auto&v=m["foo"];auto it=upper_bound(v.begin(),v.end(),t,[](int x,auto p){return x<p.first;});cout<<(it==v.begin()?"":prev(it)->second);`,
    `vector<int>a{2,5,6,0,0,1,2};int t=0,l=0,r=a.size()-1;bool ok=false;while(l<=r){int m=(l+r)/2;if(a[m]==t){ok=true;break;}if(a[l]==a[m]&&a[m]==a[r])++l,--r;else if(a[l]<=a[m]){if(a[l]<=t&&t<a[m])r=m-1;else l=m+1;}else if(a[m]<t&&t<=a[r])l=m+1;else r=m-1;}cout<<ok;`,
    `vector<vector<int>>a{{1,5,9},{10,11,13},{12,13,15}};int k=8,l=a[0][0],r=a.back().back();while(l<r){int m=l+(r-l)/2,c=0;for(auto&row:a)c+=upper_bound(row.begin(),row.end(),m)-row.begin();if(c<k)l=m+1;else r=m;}cout<<l;`,
    `vector<int>a{7,2,5,10,8};int k=2,l=*max_element(a.begin(),a.end()),r=accumulate(a.begin(),a.end(),0);while(l<r){int m=l+(r-l)/2,p=1,s=0;for(int x:a)if(s+x>m)++p,s=x;else s+=x;if(p<=k)r=m;else l=m+1;}cout<<l;`,
  ],
  trees: [
    `vector<int>level{3,9,20,-1,-1,15,7};queue<pair<int,int>>q;q.push({0,1});int depth=0;while(!q.empty()){auto [i,d]=q.front();q.pop();depth=max(depth,d);int l=2*i+1,r=l+1;if(l<(int)level.size()&&level[l]!=-1)q.push({l,d+1});if(r<(int)level.size()&&level[r]!=-1)q.push({r,d+1});}cout<<depth;`,
    `vector<int>a{1,2,3},b{1,2,3};cout<<(a==b);`,
    `vector<int>a{4,2,7,1,3,6,9};for(int i=0;i<(int)a.size();++i)if(a[i]!=-1){int l=2*i+1,r=l+1;if(l<(int)a.size())swap(a[l],a[r]);}for(int x:a)cout<<x<<" ";`,
    `vector<vector<int>>a{{3,9,20,-1,-1,15,7}};for(auto&v:a){for(int x:v)if(x!=-1)cout<<x<<" ";cout<<"| ";}`,
    `vector<int>a{5,1,4,0,3,6};function<bool(int,long long,long long)>valid=[&](int i,long long low,long long high){if(i>=a.size()||a[i]==0)return true;return a[i]>low&&a[i]<high&&valid(2*i+1,low,a[i])&&valid(2*i+2,a[i],high);};cout<<valid(0,LLONG_MIN,LLONG_MAX);`,
    `vector<int>a{6,2,8,0,4,7,9,0,0,3,5};int p=2,q=8,i=0;while(i<a.size()&&a[i]!=0){if(p<a[i]&&q<a[i])i=2*i+1;else if(p>a[i]&&q>a[i])i=2*i+2;else break;}cout<<a[i];`,
    `vector<int>a{3,5,1,6,2,0,8,0,0,7,4};int p=5,q=1;function<int(int)>f=[&](int i){if(i>=a.size()||!a[i])return 0;if(a[i]==p||a[i]==q)return a[i];int l=f(2*i+1),r=f(2*i+2);if(l&&r)return a[i];return l?l:r;};cout<<f(0);`,
    `vector<int>a{3,9,20,0,0,15,7};function<int(int)>h=[&](int i){if(i>=a.size()||!a[i])return 0;int l=h(2*i+1),r=h(2*i+2);if(l<0||r<0||abs(l-r)>1)return -1;return 1+max(l,r);};cout<<(h(0)>=0);`,
    `vector<int>a{1,2,3,4,5};int best=0;function<int(int)>h=[&](int i){if(i>=a.size())return 0;int l=h(2*i+1),r=h(2*i+2);best=max(best,l+r);return 1+max(l,r);};h(0);cout<<best;`,
    `vector<int>a{5,4,8,11,0,13,4,7,2,0,0,0,1};int target=22;function<bool(int,int)>f=[&](int i,int s){if(i>=a.size()||!a[i])return false;s+=a[i];if(2*i+1>=a.size()||(!a[2*i+1]&&!a[2*i+2]))return s==target;return f(2*i+1,s)||f(2*i+2,s);};cout<<f(0,0);`,
    `vector<int>pre{3,9,20,15,7},in{9,3,15,20,7};unordered_map<int,int>pos;for(int i=0;i<(int)in.size();++i)pos[in[i]]=i;cout<<"Use preorder root "<<pre[0]<<" at inorder index "<<pos[pre[0]];`,
    `vector<int>a{3,1,4,0,2};int k=1,count=0;function<void(int)>dfs=[&](int i){if(i>=a.size()||!a[i])return;dfs(2*i+1);if(++count==k){cout<<a[i];return;}dfs(2*i+2);};dfs(0);`,
    `vector<int>a{1,2,3,0,0,4,5};for(int x:a)if(x)cout<<x<<",";else cout<<"#, ";`,
    `vector<vector<int>>levels{{1},{2,3},{4,5,6,7}};for(auto&v:levels)cout<<v.back()<<" ";`,
    `vector<int>a{1,2,5,3,4,0,6};vector<int>pre;function<void(int)>dfs=[&](int i){if(i>=a.size()||!a[i])return;pre.push_back(a[i]);dfs(2*i+1);dfs(2*i+2);};dfs(0);for(int i=0;i+1<(int)pre.size();++i)cout<<pre[i]<<" -> ";cout<<pre.back()<<" -> null";`,
  ],
  graphs: [
    `vector<string>g{"11000","11000","00100","00011"};int n=0;function<void(int,int)>dfs=[&](int r,int c){if(r<0||c<0||r>=g.size()||c>=g[0].size()||g[r][c]!='1')return;g[r][c]='0';dfs(r+1,c);dfs(r-1,c);dfs(r,c+1);dfs(r,c-1);};for(int i=0;i<g.size();++i)for(int j=0;j<g[0].size();++j)if(g[i][j]=='1')++n,dfs(i,j);cout<<n;`,
    `vector<vector<int>>g{{1,1,1},{1,1,0},{1,0,1}};int sr=1,sc=1,color=2,old=g[sr][sc];queue<pair<int,int>>q;q.push({sr,sc});g[sr][sc]=color;while(!q.empty()){auto[r,c]=q.front();q.pop();for(auto [dr,dc]:vector<pair<int,int>>{{1,0},{-1,0},{0,1},{0,-1}}){int y=r+dr,x=c+dc;if(y>=0&&x>=0&&y<g.size()&&x<g[0].size()&&g[y][x]==old)g[y][x]=color,q.push({y,x});}}cout<<g[0][0];`,
    `struct Node{int v;vector<Node*>next;Node(int x):v(x){}};Node a(1),b(2),c(3);a.next={&b,&c};b.next={&a,&c};c.next={&a,&b};unordered_map<Node*,Node*>copies;function<Node*(Node*)>clone=[&](Node*x){if(!x)return (Node*)nullptr;if(copies.count(x))return copies[x];Node*y=new Node(x->v);copies[x]=y;for(Node*z:x->next)y->next.push_back(clone(z));return y;};Node*copy=clone(&a);cout<<copy->v<<" has "<<copy->next.size()<<" neighbors";for(auto entry:copies)delete entry.second;`,
    `int n=2;vector<vector<int>>e{{1,0}};vector<int>d(n);for(auto x:e)++d[x[0]];queue<int>q;for(int i=0;i<n;++i)if(!d[i])q.push(i);int seen=0;while(!q.empty()){int u=q.front();q.pop();++seen;for(auto x:e)if(x[1]==u&&!--d[x[0]])q.push(x[0]);}cout<<(seen==n);`,
    `int n=4;vector<vector<int>>e{{1,0},{2,0},{3,1},{3,2}};vector<int>d(n);vector<vector<int>>g(n);for(auto x:e)g[x[1]].push_back(x[0]),++d[x[0]];queue<int>q;for(int i=0;i<n;++i)if(!d[i])q.push(i);while(!q.empty()){int u=q.front();q.pop();cout<<u<<" ";for(int v:g[u])if(!--d[v])q.push(v);}`,
    `vector<string>g{"2","1"};queue<pair<int,int>>q;q.push({0,0});int minute=0;while(!q.empty()){int n=q.size();bool change=false;while(n--){auto[r,c]=q.front();q.pop();for(auto [y,x]:vector<pair<int,int>>{{r+1,c},{r-1,c},{r,c+1},{r,c-1}})if(y>=0&&x>=0&&y<g.size()&&x<g[0].size()&&g[y][x]=='1')g[y][x]='2',q.push({y,x}),change=true;}if(change)++minute;}cout<<minute;`,
    `vector<vector<int>>h{{1,2,2,3},{3,2,3,4},{2,4,5,3},{6,7,1,4}};int m=h.size(),n=h[0].size();vector<vector<int>>pac(m,vector<int>(n)),atl=pac;auto flood=[&](vector<vector<int>>&seen,bool ocean){queue<pair<int,int>>q;for(int i=0;i<m;++i)q.push({i,ocean?0:n-1});for(int j=0;j<n;++j)q.push({ocean?0:m-1,j});while(!q.empty()){int r=q.front().first,c=q.front().second;q.pop();if(seen[r][c])continue;seen[r][c]=1;for(pair<int,int>d:vector<pair<int,int>>{{1,0},{-1,0},{0,1},{0,-1}}){int y=r+d.first,x=c+d.second;if(y>=0&&x>=0&&y<m&&x<n&&h[y][x]>=h[r][c])q.push({y,x});}}};flood(pac,true);flood(atl,false);for(int i=0;i<m;++i)for(int j=0;j<n;++j)if(pac[i][j]&&atl[i][j])cout<<"("<<i<<","<<j<<") ";`,
    `int n=5;vector<vector<int>>e{{0,1},{0,2},{0,3},{1,4}};vector<vector<int>>g(n);for(auto x:e)g[x[0]].push_back(x[1]),g[x[1]].push_back(x[0]);vector<int>v(n);queue<int>q;q.push(0);v[0]=1;while(!q.empty()){int u=q.front();q.pop();for(int x:g[u])if(!v[x])v[x]=1,q.push(x);}cout<<(count(v.begin(),v.end(),1)==n&&e.size()==n-1);`,
    `vector<int>p(5);iota(p.begin(),p.end(),0);function<int(int)>f=[&](int x){return p[x]==x?x:p[x]=f(p[x]);};for(auto e:vector<pair<int,int>>{{0,1},{1,2},{2,3}}){int a=f(e.first),b=f(e.second);if(a==b){cout<<e.first<<" "<<e.second;break;}p[a]=b;}`,
    `vector<vector<pair<int,int>>>g(4);g[0]={{1,1},{2,4}};g[1]={{2,2},{3,6}};g[2]={{3,3}};vector<int>d(4,INT_MAX);d[0]=0;priority_queue<pair<int,int>,vector<pair<int,int>>,greater<pair<int,int>>>q;q.push({0,0});while(!q.empty()){auto[du,u]=q.top();q.pop();if(du!=d[u])continue;for(auto[v,w]:g[u])if(d[v]>du+w)d[v]=du+w,q.push({d[v],v});}for(int x:d)cout<<x<<" ";`,
    `vector<string>w{"hot","dot","dog","lot","log","cog"};queue<pair<string,int>>q;q.push({"hit",1});unordered_set<string>s(w.begin(),w.end());while(!q.empty()){auto[x,d]=q.front();q.pop();if(x=="cog"){cout<<d;break;}for(int i=0;i<x.size();++i){char old=x[i];for(char c='a';c<='z';++c){x[i]=c;if(s.erase(x))q.push({x,d+1});}x[i]=old;}}`,
    `vector<vector<string>>a{{"John","a@mail","b@mail"},{"Mary","c@mail"},{"John","b@mail","d@mail"}};vector<int>p(a.size());iota(p.begin(),p.end(),0);function<int(int)>find=[&](int x){return p[x]==x?x:p[x]=find(p[x]);};unordered_map<string,int>owner;for(int i=0;i<a.size();++i)for(int j=1;j<a[i].size();++j){string email=a[i][j];if(owner.count(email))p[find(i)]=find(owner[email]);else owner[email]=i;}map<int,set<string>>groups;for(auto entry:owner)groups[find(entry.second)].insert(entry.first);for(auto&group:groups){cout<<a[group.first][0]<<": ";for(auto&email:group.second)cout<<email<<" ";cout<<"| ";}`,
    `vector<vector<int>>g{{0,1},{1,0}};queue<pair<int,int>>q;q.push({0,0});g[0][0]=1;int dist=1;while(!q.empty()){int z=q.size();while(z--){auto[r,c]=q.front();q.pop();if(r==1&&c==1){cout<<dist;return 0;}for(auto[y,x]:vector<pair<int,int>>{{r+1,c},{r-1,c},{r,c+1},{r,c-1}})if(y>=0&&x>=0&&y<2&&x<2&&!g[y][x])g[y][x]=1,q.push({y,x});}++dist;}cout<<-1;`,
    `vector<string>b{"XXXX","XOOX","XXOX","XOXX"};queue<pair<int,int>>q;for(int i=0;i<b.size();++i)for(int j=0;j<b[0].size();++j)if((i==0||j==0||i==b.size()-1||j==b[0].size()-1)&&b[i][j]=='O')q.push({i,j}),b[i][j]='S';while(!q.empty()){auto[r,c]=q.front();q.pop();for(auto[y,x]:vector<pair<int,int>>{{r+1,c},{r-1,c},{r,c+1},{r,c-1}})if(y>=0&&x>=0&&y<b.size()&&x<b[0].size()&&b[y][x]=='O')b[y][x]='S',q.push({y,x});}for(auto&row:b)for(char&c:row)c=c=='O'?'X':c=='S'?'O':c;cout<<b[1];`,
    `unordered_map<string,vector<pair<string,double>>>g;g["a"].push_back({"b",2});g["b"].push_back({"a",0.5});queue<pair<string,double>>q;q.push({"a",1});unordered_set<string>v;while(!q.empty()){auto[x,val]=q.front();q.pop();if(x=="b"){cout<<val;break;}if(!v.insert(x).second)continue;for(auto[y,w]:g[x])q.push({y,val*w});}`,
  ],
  backtracking: [
    `vector<int>a{1,2,3},p;function<void(int)>f=[&](int i){if(i==a.size()){cout<<"{";for(int x:p)cout<<x;cout<<"} ";return;}f(i+1);p.push_back(a[i]);f(i+1);p.pop_back();};f(0);`,
    `vector<int>a{1,2,2};sort(a.begin(),a.end());vector<int>p;function<void(int)>f=[&](int i){cout<<"{";for(int x:p)cout<<x;cout<<"} ";for(int j=i;j<a.size();++j){if(j>i&&a[j]==a[j-1])continue;p.push_back(a[j]);f(j+1);p.pop_back();}};f(0);`,
    `vector<int>a{1,2,3},p;vector<int>used(3);function<void()>f=[&](){if(p.size()==a.size()){for(int x:p)cout<<x;cout<<" ";return;}for(int i=0;i<a.size();++i)if(!used[i]){used[i]=1;p.push_back(a[i]);f();p.pop_back();used[i]=0;}};f();`,
    `vector<int>a{2,3,6,7},p;function<void(int,int)>f=[&](int i,int r){if(!r){for(int x:p)cout<<x<<" ";cout<<"|";return;}for(int j=i;j<a.size()&&a[j]<=r;++j){p.push_back(a[j]);f(j,r-a[j]);p.pop_back();}};f(0,7);`,
    `vector<int>a{10,1,2,7,6,1,5},p;sort(a.begin(),a.end());function<void(int,int)>f=[&](int i,int r){if(!r){for(int x:p)cout<<x<<" ";cout<<"|";return;}for(int j=i;j<a.size()&&a[j]<=r;++j){if(j>i&&a[j]==a[j-1])continue;p.push_back(a[j]);f(j+1,r-a[j]);p.pop_back();}};f(0,8);`,
    `vector<string>m{"","","abc","def","ghi","jkl","mno","pqrs","tuv","wxyz"};string d="23",p;function<void(int)>f=[&](int i){if(i==d.size()){cout<<p<<" ";return;}for(char c:m[d[i]-'0'])p+=c,f(i+1),p.pop_back();};f(0);`,
    `int n=3;function<void(string,int,int)>f=[&](string s,int o,int c){if(s.size()==2*n){cout<<s<<" ";return;}if(o<n)f(s+"(",o+1,c);if(c<o)f(s+")",o,c+1);};f("",0,0);`,
    `vector<string>b{"ABCE","SFCS","ADEE"};string w="ABCCED";function<bool(int,int,int)>f=[&](int r,int c,int i){if(i==w.size())return true;if(r<0||c<0||r>=b.size()||c>=b[0].size()||b[r][c]!=w[i])return false;char x=b[r][c];b[r][c]='#';bool ok=f(r+1,c,i+1)||f(r-1,c,i+1)||f(r,c+1,i+1)||f(r,c-1,i+1);b[r][c]=x;return ok;};bool ok=false;for(int r=0;r<b.size();++r)for(int c=0;c<b[0].size();++c)ok|=f(r,c,0);cout<<ok;`,
    `string s="aab";vector<string>p;function<void(int)>f=[&](int i){if(i==s.size()){for(auto x:p)cout<<x<<"|";cout<<" ";return;}for(int j=i;j<s.size();++j){string x=s.substr(i,j-i+1),r=x;reverse(r.begin(),r.end());if(x==r){p.push_back(x);f(j+1);p.pop_back();}}};f(0);`,
    `int n=4;vector<int>col(n,-1);function<void(int)>f=[&](int r){if(r==n){for(int x:col)cout<<x;cout<<" ";return;}for(int c=0;c<n;++c){bool ok=true;for(int i=0;i<r;++i)if(col[i]==c||abs(col[i]-c)==r-i)ok=false;if(ok)col[r]=c,f(r+1);}};f(0);`,
    `string s="25525511135";function<void(int,int,string)>f=[&](int i,int parts,string out){if(parts==4){if(i==s.size())cout<<out<<" ";return;}for(int n=1;n<=3&&i+n<=s.size();++n){string x=s.substr(i,n);if((n>1&&x[0]=='0')||stoi(x)>255)continue;f(i+n,parts+1,out+(parts?".":"")+x);}};f(0,0,"");`,
    `int k=3,n=7,target=7;vector<int>p;function<void(int,int,int)>f=[&](int x,int left,int sum){if(!left){if(sum==target){for(int v:p)cout<<v;cout<<" ";}return;}for(int i=x;i<=9-left+1;++i){p.push_back(i);f(i+1,left-1,sum+i);p.pop_back();}};f(1,k,0);`,
    `vector<vector<int>>b{{5,3,0,0},{6,0,0,1},{0,9,8,0},{8,0,0,6}};function<bool()>f=[&](){for(int r=0;r<4;++r)for(int c=0;c<4;++c)if(!b[r][c]){for(int x=1;x<=4;++x){bool ok=true;for(int i=0;i<4;++i)if(b[r][i]==x||b[i][c]==x)ok=false;int sr=r/2*2,sc=c/2*2;for(int i=sr;i<sr+2;++i)for(int j=sc;j<sc+2;++j)if(b[i][j]==x)ok=false;if(ok){b[r][c]=x;if(f())return true;b[r][c]=0;}}return false;}return true;};f();cout<<"Solved";`,
    `vector<int>a{1,1,2,2,2};int target=accumulate(a.begin(),a.end(),0)/4;sort(a.rbegin(),a.rend());vector<int>side(4);function<bool(int)>place=[&](int i){if(i==a.size())return true;for(int j=0;j<4;++j){if(side[j]+a[i]>target)continue;side[j]+=a[i];if(place(i+1))return true;side[j]-=a[i];if(side[j]==0)break;}return false;};cout<<(accumulate(a.begin(),a.end(),0)%4==0&&place(0));`,
    `vector<int>a{4,3,2,3,5,2,1};int k=4,sum=accumulate(a.begin(),a.end(),0),target=sum/k;sort(a.rbegin(),a.rend());vector<int>bucket(k);function<bool(int)>f=[&](int i){if(i==a.size())return true;for(int j=0;j<k;++j){if(bucket[j]+a[i]>target)continue;bucket[j]+=a[i];if(f(i+1))return true;bucket[j]-=a[i];if(bucket[j]==0)break;}return false;};cout<<f(0);`,
  ],
  'dynamic-programming': [
    `int n=5,a=1,b=1;for(int i=2;i<=n;++i){int c=a+b;a=b;b=c;}cout<<b;`,
    `vector<int>a{2,7,9,3,1};int take=0,skip=0;for(int x:a){int n=skip+x;skip=max(skip,take);take=n;}cout<<max(take,skip);`,
    `vector<int>a{2,3,2};auto f=[&](int l,int r){int x=0,y=0;for(int i=l;i<=r;++i){int z=max(y,x+a[i]);x=y;y=z;}return y;};cout<<max(a[0],f(1,a.size()-1));`,
    `vector<int>c{1,2,5};int amount=11;vector<int>d(amount+1,amount+1);d[0]=0;for(int x:c)for(int i=x;i<=amount;++i)d[i]=min(d[i],d[i-x]+1);cout<<(d[amount]>amount?-1:d[amount]);`,
    `vector<int>a{10,9,2,5,3,7,101,18},t;for(int x:a){auto i=lower_bound(t.begin(),t.end(),x);if(i==t.end())t.push_back(x);else *i=x;}cout<<t.size();`,
    `string s="leetcode";unordered_set<string>d{"leet","code"};vector<bool>dp(s.size()+1);dp[0]=true;for(int i=1;i<=s.size();++i)for(int j=0;j<i;++j)if(dp[j]&&d.count(s.substr(j,i-j)))dp[i]=true;cout<<dp.back();`,
    `int m=3,n=7;vector<int>dp(n,1);for(int i=1;i<m;++i)for(int j=1;j<n;++j)dp[j]+=dp[j-1];cout<<dp.back();`,
    `vector<vector<int>>a{{1,3,1},{1,5,1},{4,2,1}};for(int i=0;i<a.size();++i)for(int j=0;j<a[0].size();++j)if(i||j)a[i][j]+=min(i?a[i-1][j]:INT_MAX,j?a[i][j-1]:INT_MAX);cout<<a.back().back();`,
    `string a="abcde",b="ace";vector<int>d(b.size()+1);for(char x:a){vector<int>n(b.size()+1);for(int j=1;j<=b.size();++j)n[j]=x==b[j-1]?d[j-1]+1:max(d[j],n[j-1]);d=n;}cout<<d.back();`,
    `string a="horse",b="ros";vector<int>d(b.size()+1);iota(d.begin(),d.end(),0);for(int i=1;i<=a.size();++i){int prev=d[0];d[0]=i;for(int j=1;j<=b.size();++j){int old=d[j];d[j]=a[i-1]==b[j-1]?prev+0:1+min({prev,d[j],d[j-1]});prev=old;}}cout<<d.back();`,
    `vector<int>w{1,3,4,5},v{1,4,5,7};int cap=7;vector<int>d(cap+1);for(int i=0;i<w.size();++i)for(int c=cap;c>=w[i];--c)d[c]=max(d[c],d[c-w[i]]+v[i]);cout<<d[cap];`,
    `vector<int>a{1,5,11,5};int sum=accumulate(a.begin(),a.end(),0);vector<bool>d(sum/2+1);d[0]=true;for(int x:a)for(int i=sum/2;i>=x;--i)d[i]=d[i]||d[i-x];cout<<(sum%2==0&&d[sum/2]);`,
    `string s="226";vector<int>d(s.size()+1);d[0]=1;for(int i=1;i<=s.size();++i){if(s[i-1]!='0')d[i]+=d[i-1];if(i>1&&s[i-2]!='0'&&stoi(s.substr(i-2,2))<=26)d[i]+=d[i-2];}cout<<d.back();`,
    `vector<int>a{2,3,-2,4};int high=a[0],low=a[0],best=a[0];for(int i=1;i<a.size();++i){int x=a[i];if(x<0)swap(high,low);high=max(x,high*x);low=min(x,low*x);best=max(best,high);}cout<<best;`,
    `vector<int>p{1,2,3,0};int hold=INT_MIN,sold=0,rest=0;for(int x:p){int oldSold=sold;sold=hold==INT_MIN?INT_MIN:hold+x;hold=max(hold,rest-x);rest=max(rest,oldSold);}cout<<max(sold,rest);`,
  ],
};

export function getProblemCode(topicId: string, index: number): string {
  const body = bodies[topicId]?.[index];
  if (!body) {
    throw new Error(`Missing C++ solution for ${topicId} problem ${index + 1}`);
  }
  const cleanBody = body
    .replaceAll(
      'for(auto&[k,v]:g){for(auto&s:v)cout<<s<<" ";cout<<"| ";}',
      'for(auto entry:g){for(auto& value:entry.second)cout<<value<<" ";cout<<"| ";}',
    )
    .replaceAll(
      'for(auto [x,n]:f)v.push_back({-n,x});',
      'for(auto entry:f)v.push_back({-entry.second,entry.first});',
    )
    .replaceAll('auto [i,d]=q.front();', 'int i=q.front().first,d=q.front().second;')
    .replaceAll('auto[r,c]=q.front();', 'int r=q.front().first,c=q.front().second;')
    .replaceAll('auto [r,c]=q.front();', 'int r=q.front().first,c=q.front().second;')
    .replaceAll('auto[du,u]=q.top();', 'int du=q.top().first,u=q.top().second;')
    .replaceAll('auto[x,d]=q.front();', 'string x=q.front().first;int d=q.front().second;')
    .replaceAll('auto[x,val]=q.front();', 'string x=q.front().first;double val=q.front().second;')
    .replaceAll('for(auto [dr,dc]:', 'for(pair<int,int> dir:')
    .replaceAll('r+dr,x=c+dc', 'r+dir.first,x=c+dir.second')
    .replaceAll('for(auto[y,x]:vector<pair<int,int>>', 'for(auto cell:vector<pair<int,int>>')
    .replaceAll('for(auto [y,x]:vector<pair<int,int>>', 'for(auto cell:vector<pair<int,int>>')
    .replaceAll('for(auto[v,w]:g[u])', 'for(auto edge:g[u])')
    .replaceAll('d[v]>du+w', 'd[edge.first]>du+edge.second')
    .replaceAll(
      'd[v]=du+w,q.push({d[v],v})',
      'd[edge.first]=du+edge.second,q.push({d[edge.first],edge.first})',
    )
    .replaceAll(
      'for(auto&[email,i]:owner)cout<<a[i][0]<<":"<<email<<" ";',
      'for(auto entry:owner)cout<<a[entry.second][0]<<":"<<entry.first<<" ";',
    )
    .replaceAll(
      'for(auto cell:vector<pair<int,int>>',
      'int y=0,x=0;for(auto cell:vector<pair<int,int>>',
    )
    .replaceAll(')if(y>=', ')if((y=cell.first,x=cell.second),y>=')
    .replaceAll(
      'for(auto[y,w]:g[x])q.push({y,val*w});',
      'for(auto edge:g[x])q.push({edge.first,val*edge.second});',
    );

  const reqHeaders = getRequiredHeaders(cleanBody)
    .map((h) => `#include <${h}>`)
    .join('\n');
  const formattedBody = formatCppCode(cleanBody);

  const program = `${reqHeaders}\n\nusing namespace std;\n\nint main() {\n${formattedBody}\n    return 0;\n}\n`;
  return addCppLineExplanations(program);
}
