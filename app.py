from flask import Flask, render_template, jsonify
import urllib.request
import xml.etree.ElementTree as ET

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/release-notes')
def get_release_notes():
    url = "https://docs.cloud.google.com/feeds/bigquery-release-notes.xml"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        with urllib.request.urlopen(req) as response:
            xml_data = response.read()
            
        root = ET.fromstring(xml_data)
        ns = {'atom': 'http://www.w3.org/2005/Atom'}
        
        notes = []
        for entry in root.findall('atom:entry', ns):
            title_elem = entry.find('atom:title', ns)
            title = title_elem.text if title_elem is not None else 'Update'
            
            updated_elem = entry.find('atom:updated', ns)
            updated = updated_elem.text if updated_elem is not None else ''
            
            content_elem = entry.find('atom:content', ns)
            if content_elem is None:
                content_elem = entry.find('atom:summary', ns)
            content = content_elem.text if content_elem is not None else ''
            
            link_elem = entry.find('atom:link', ns)
            link = link_elem.attrib['href'] if link_elem is not None else 'https://cloud.google.com/bigquery/docs/release-notes'
            
            notes.append({
                'title': title,
                'updated': updated,
                'content': content,
                'link': link
            })
            
        return jsonify({'status': 'success', 'data': notes})
    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)
